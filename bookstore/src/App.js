import { useState } from "react";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import About from "./component/About";
import Contact from "./component/Contact";
import Cart from "./component/Cart";
import "./Style.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const books = [
    { title: "Atomic Habits", price: 20, image: "https://images-na.ssl-images-amazon.com/images/I/81OthjkJBuL.jpg" },
    { title: "The Alchemist", price: 15, image: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpghttps://images-na.ssl-images-amazon.com/images/I/81Ox45cG4nL.jpg" },
    { title: "Rich Dad Poor Dad", price: 18, image: "https://m.media-amazon.com/images/I/91VokXkn8hL.jpg" },
    { title: "1984", price: 22, image: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg" },
    { title: "To Kill a Mockingbird", price: 25, image: "https://covers.openlibrary.org/b/id/7984916-L.jpg" },
    { title: "The Great Gatsby", price: 18, image: "https://m.media-amazon.com/images/I/81af+MCATTL.jpg" },
    { title: "Harry Potter", price: 30, image: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg" },
    { title: "The Hobbit", price: 28, image: "https://m.media-amazon.com/images/I/91b0C2YNSrL.jpg" },
    { title: "The Catcher in the Rye", price: 20, image: "https://m.media-amazon.com/images/I/81OthjkJBuL.jpg" },
    { title: "Pride and Prejudice", price: 18, image: "https://covers.openlibrary.org/b/id/7984916-L.jpg" }
  ];

  const addBook = (book) => setCart(prev => [...prev, book]);
  const removeBook = (title) => setCart(prev => prev.filter(b => b.title !== title));

  return (
    <div className="container">
      <Navbar setPage={setPage} />
      {page === "home" && <Home books={books} addBook={addBook} />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "cart" && <Cart cart={cart} removeBook={removeBook} />}
    </div>
  );
}