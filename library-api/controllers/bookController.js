const db = require('../data/database');

// GET semua buku
const getAllBooks = (req, res) => {
  res.json({
    success: true,
    data: db.books,
    total: db.books.length
  });
};

// GET buku by ID
const getBookById = (req, res) => {
  const id = parseInt(req.params.id);
  const book = db.books.find(b => b.id === id);
  
  if (!book) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }
  
  res.json({ success: true, data: book });
};

// POST tambah buku
const createBook = (req, res) => {
  const { title, author, category, stock } = req.body;
  
  if (!title || !author || !category) {
    return res.status(400).json({ success: false, message: 'Title, author, category wajib diisi' });
  }
  
  const newBook = {
    id: db.nextBookId++,
    title,
    author,
    category,
    stock: stock || 1
  };
  
  db.books.push(newBook);
  res.status(201).json({ success: true, data: newBook });
};

// PUT update buku
const updateBook = (req, res) => {
  const id = parseInt(req.params.id);
  const index = db.books.findIndex(b => b.id === id);
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }
  
  db.books[index] = { ...db.books[index], ...req.body, id };
  res.json({ success: true, data: db.books[index] });
};

// DELETE buku
const deleteBook = (req, res) => {
  const id = parseInt(req.params.id);
  const index = db.books.findIndex(b => b.id === id);
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }
  
  db.books.splice(index, 1);
  res.json({ success: true, message: 'Buku berhasil dihapus' });
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };