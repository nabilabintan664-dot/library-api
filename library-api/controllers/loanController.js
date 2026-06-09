const db = require('../data/database');

// GET semua peminjaman
const getAllLoans = (req, res) => {
  const loansWithDetails = db.loans.map(loan => {
    const book = db.books.find(b => b.id === loan.book_id);
    const member = db.members.find(m => m.id === loan.member_id);
    return {
      ...loan,
      book_title: book ? book.title : 'Unknown',
      member_name: member ? member.name : 'Unknown'
    };
  });
  
  res.json({ success: true, data: loansWithDetails });
};

// POST peminjaman baru
const createLoan = (req, res) => {
  const { member_id, book_id } = req.body;
  
  if (!member_id || !book_id) {
    return res.status(400).json({ success: false, message: 'member_id dan book_id wajib diisi' });
  }
  
  // Cek apakah buku tersedia
  const book = db.books.find(b => b.id === book_id);
  if (!book) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }
  
  if (book.stock < 1) {
    return res.status(400).json({ success: false, message: 'Stok buku habis' });
  }
  
  // Cek apakah anggota ada
  const member = db.members.find(m => m.id === member_id);
  if (!member) {
    return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan' });
  }
  
  // Hitung tanggal jatuh tempo (7 hari dari sekarang)
  const loanDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 7);
  
  const newLoan = {
    id: db.nextLoanId++,
    member_id: parseInt(member_id),
    book_id: parseInt(book_id),
    loan_date: loanDate.toISOString().split('T')[0],
    due_date: dueDate.toISOString().split('T')[0],
    return_date: null,
    fine: 0
  };
  
  // Kurangi stok buku
  book.stock--;
  
  db.loans.push(newLoan);
  res.status(201).json({ success: true, data: newLoan });
};

// PUT mengembalikan buku
const returnBook = (req, res) => {
  const id = parseInt(req.params.id);
  const loan = db.loans.find(l => l.id === id);
  
  if (!loan) {
    return res.status(404).json({ success: false, message: 'Peminjaman tidak ditemukan' });
  }
  
  if (loan.return_date !== null) {
    return res.status(400).json({ success: false, message: 'Buku sudah dikembalikan sebelumnya' });
  }
  
  const returnDate = new Date();
  const dueDate = new Date(loan.due_date);
  
  // Hitung denda jika terlambat (Rp5000 per hari)
  let fine = 0;
  if (returnDate > dueDate) {
    const daysLate = Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24));
    fine = daysLate * 5000;
  }
  
  loan.return_date = returnDate.toISOString().split('T')[0];
  loan.fine = fine;
  
  // Tambah stok buku kembali
  const book = db.books.find(b => b.id === loan.book_id);
  if (book) book.stock++;
  
  res.json({ 
    success: true, 
    message: fine > 0 ? `Buku dikembalikan terlambat ${fine/5000} hari, denda Rp${fine}` : 'Buku dikembalikan tepat waktu',
    data: loan
  });
};

module.exports = { getAllLoans, createLoan, returnBook };