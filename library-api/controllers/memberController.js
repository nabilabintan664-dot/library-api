const db = require('../data/database');

const getAllMembers = (req, res) => {
  res.json({ success: true, data: db.members });
};

const getMemberById = (req, res) => {
  const id = parseInt(req.params.id);
  const member = db.members.find(m => m.id === id);
  
  if (!member) {
    return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan' });
  }
  
  // Ambil riwayat peminjaman anggota
  const memberLoans = db.loans.filter(l => l.member_id === id);
  
  res.json({ 
    success: true, 
    data: { ...member, loans_history: memberLoans }
  });
};

const createMember = (req, res) => {
  const { name, email, phone } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name dan email wajib diisi' });
  }
  
  const newMember = {
    id: db.nextMemberId++,
    name,
    email,
    phone: phone || ''
  };
  
  db.members.push(newMember);
  res.status(201).json({ success: true, data: newMember });
};

const updateMember = (req, res) => {
  const id = parseInt(req.params.id);
  const index = db.members.findIndex(m => m.id === id);
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan' });
  }
  
  db.members[index] = { ...db.members[index], ...req.body, id };
  res.json({ success: true, data: db.members[index] });
};

const deleteMember = (req, res) => {
  const id = parseInt(req.params.id);
  const index = db.members.findIndex(m => m.id === id);
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan' });
  }
  
  // Cek apakah anggota masih punya buku yang belum dikembalikan
  const activeLoans = db.loans.some(l => l.member_id === id && l.return_date === null);
  
  if (activeLoans) {
    return res.status(400).json({ success: false, message: 'Anggota masih memiliki buku yang belum dikembalikan' });
  }
  
  db.members.splice(index, 1);
  res.json({ success: true, message: 'Anggota berhasil dihapus' });
};

module.exports = { getAllMembers, getMemberById, createMember, updateMember, deleteMember };