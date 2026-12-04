const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  let username = req.body.username;
  let password = req.body.password;

  console.log(username);
  console.log(password);

  if (username && password) {
    if (isValid(username)) {
      users.push({"username":username, "password":password});
      res.status(200).json({message:"le user "+username+ " à été enregistré"});
    }else{
      res.status(400).json({message:"le user "+username+ " existe déja"});
    }
  }else{
         res.status(400).json({message:"veuillez donner un username et password valide"});
  }
});


let getBookPromise = new Promise ((resolve, reject) =>{
  resolve(JSON.stringify(books,null,4));
}
);

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  getBookPromise.then((successMessage) => {
    return res.send(successMessage);
  })
});

// Get book details based on ISBN
//public_users.get('/isbn/:isbn',function (req, res) {
//   let isbn = req.params.isbn;

//  return res.send(JSON.stringify(books[isbn],null,4));
// });
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;

  const getBookByIsbn = new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject(new Error("Book not found"));
    }
  });

  getBookByIsbn
    .then((book) => res.status(200).send(JSON.stringify(book, null, 4)))
    .catch((err) => res.status(404).json({ message: err.message }));
});  

// Get book details based on author
// public_users.get('/author/:author',function (req, res) {
  
//   let author = req.params.author;

//   let b = Object.values(books).filter((b) => b.author === author);

//   return res.send(JSON.stringify(b,null,4));
// });

public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;

  const getBookByAuthor = new Promise((resolve, reject) => {
    const b = Object.values(books).filter((b) => b.author === author);
    if (b.length > 0) {
      resolve(b);
    } else {
      reject(new Error("Book not found"));
    }
  });

  getBookByAuthor
    .then((book) => res.status(200).send(JSON.stringify(book, null, 4)))
    .catch((err) => res.status(404).json({ message: err.message }));
});  


// Get all books based on title
// public_users.get('/title/:title',function (req, res) {

//   let title = req.params.title;

//   let b = Object.values(books).filter((b) => b.title === title);

//   return res.send(JSON.stringify(b,null,4));
// });

public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;

  const getBookByTitle = new Promise((resolve, reject) => {
    const b = Object.values(books).filter((b) => b.title === title);
    if (b.length > 0) {
      resolve(b);
    } else {
      reject(new Error("Book not found"));
    }
  });

  getBookByTitle
    .then((book) => res.status(200).send(JSON.stringify(book, null, 4)))
    .catch((err) => res.status(404).json({ message: err.message }));
});  

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  let isbn = req.params.isbn;

  return res.send(books[isbn].reviews);
});



module.exports.general = public_users;
