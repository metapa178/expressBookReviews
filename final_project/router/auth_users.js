const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [{"username":"arthur", "password":"art"}, {"username":"marianne", "password":"mar"}];

const isValid = (username)=>{ 
  let u = users.find((p)=>{return p.username === username;});
  return !u;
}

const authenticatedUser = (username,password)=>{ //returns boolean
let validusers = users.filter((user) => {
    return user.username === username && user.password === password;
  });
  return validusers.length > 0;
}

//only registered users can login
regd_users.post("/login", (req,res) => {
   const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }

  if (authenticatedUser(username, password)) {
    let accessToken = jwt.sign({
      data: password
    }, 'access', { expiresIn: 60 * 60 });

    req.session.authorization = {
      accessToken, username
    };
    console.log(req.session);
    return res.status(200).send("User successfully logged in");
  } else {
    return res.status(208).json({ message: "Invalid Login. Check username and password" });
  }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {

  let review = req.query.review;
  let isbn = req.params.isbn;
 console.log(review);
 console.log(isbn);
 
  if (!review)
  {
    return res.status(400).json({message: "no review param"});
  }

  let book = books[isbn];
 console.log(book);
  if (!book)
  {
    return res.status(400).json({message: "no such book"});
  }
  console.log(req.session.authorization.username);
  book.reviews[req.session.authorization.username] = review;
 console.log(book);
  return res.status(200).json({message: "review stored"});
});

regd_users.delete("/auth/review/:isbn", (req, res) => {
let isbn = req.params.isbn;
 console.log(isbn);
 
  let book = books[isbn];
 console.log(book);
  if (!book)
  {
    return res.status(400).json({message: "no such book"});
  }
  console.log(req.session.authorization.username);
  delete book.reviews[req.session.authorization.username];
 console.log(book);
  return res.status(200).json({message: "review deleted"});

});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
