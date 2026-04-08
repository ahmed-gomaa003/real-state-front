import "./navbar.scss";
function Navbar() {
  return (
    <nav>
      <div className="left">
        <a href="" className="logo">
          <img src="/public/logo.png" alt="" />
          <span>Gomaa Estate</span>
        </a>
        <a href="">Home</a>
        <a href="">About</a>
        <a href="">Contact</a>
        <a href="">Agents</a>
      </div>
      <div className="right">
        <a href="">sign in</a>
        <a href="" className="register">
          sign up
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
