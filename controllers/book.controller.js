const { BOOKS } = require("../models/books");

exports.getAllBooks = (req, res) => {
  res.json(BOOKS);
};
