export default function Navbar({ setPage }) {
  return (
    <div className="navbar">
      <h2 onClick={() => setPage("home")} className="logo">BookStore</h2>
      <div className="links">
        <span onClick={() => setPage("home")}>Home</span>
        <span onClick={() => setPage("about")}>About</span>
        <span onClick={() => setPage("contact")}>Contact</span>
        <span onClick={() => setPage("cart")}>Cart</span>
      </div>
    </div>
  );
}