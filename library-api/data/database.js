// Data awal
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", category: "Programming", stock: 5 },
  { id: 2, title: "Atomic Habits", author: "James Clear", category: "Self Development", stock: 3 },
  { id: 3, title: "The Pragmatic Programmer", author: "David Thomas", category: "Programming", stock: 4 }
];

let members = [
  { id: 1, name: "Budi Santoso", email: "budi@email.com", phone: "08123456789" },
  { id: 2, name: "Siti Aminah", email: "siti@email.com", phone: "08198765432" }
];

let loans = [
  { 
    id: 1, 
    member_id: 1, 
    book_id: 1, 
    loan_date: "2026-06-01", 
    due_date: "2026-06-08", 
    return_date: null, 
    fine: 0 
  }
];

let nextBookId = 4;
let nextMemberId = 3;
let nextLoanId = 2;

module.exports = { books, members, loans, nextBookId, nextMemberId, nextLoanId };