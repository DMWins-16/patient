import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

const [book, setBook] = useState(
  {
bookno: "",
bookname: "",
author: "",
subject: "",
price: ""
  });

const handleChange = (e) => {
setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };
 
const insertBook = async () => {
  try {
    await axios.post("http://localhost:5000/books/", book);
    alert("Inserted");
  } catch (err) {
    console.error(err);
  }
};

const updateBook = async () => {
    await axios.put(
      `http://localhost:5000/books/update/${book.bookno}`,book);
    alert("Updated");
  };


const deleteBook = async () => {
  try {
    await axios.delete(`http://localhost:5000/books/del/${book.bookno}`);
    alert("Deleted");
  } catch (error) {
    console.error(error);
  }
};

const clearForm = () => {
setBook({
bookno:"",
bookname:"",
      author:"",
      subject:"",
      price:""
    });
  };

  return (
<div className="container">

<div className="row">
<label>Book No :</label> 
<input  name="bookno"  value={book.bookno} onChange={handleChange} />
</div>

<div className="row">
<label>Book Name :</label>
<input name="bookname" value={book.bookname} onChange={handleChange} />
</div>

<div className="row">
<label>Author :</label>
<input  name="author"  value={book.author} onChange={handleChange} />
</div>

<div className="row">
<label>Subject :</label>
<input name="subject" value={book.subject} onChange={handleChange} />
</div>

<div className="row">
<label>Price :</label>
<input name="price" value={book.price} onChange={handleChange}  />
</div>

<div className="btns">
<button onClick={insertBook}>  Insert </button>

<button onClick={deleteBook}> Delete </button>

<button onClick={updateBook}> Modify </button>

<button onClick={clearForm}>   Clear</button>
</div>
</div>
  );
}

export default App;

