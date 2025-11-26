export default function Cart({ cart, removeBook }) {
  return (
    <div className="page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Book</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((b, i) => (
              <tr key={i}>
                <td>{b.title}</td>
                <td>${b.price}</td>
                <td><button onClick={() => removeBook(b.title)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="total">Total: ${cart.reduce((sum, b) => sum + b.price, 0)}</p>
    </div>
  );
}