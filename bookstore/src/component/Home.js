export default function Home({ books, addBook }) {
  return (
    <div className="home">
      {books.map((book, index) => (
        <div className="card" key={index}>
          <img src={book.image} alt={book.title} />
          <h3>{book.title}</h3>
          <p>${book.price}</p>
          <button onClick={() => addBook(book)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}