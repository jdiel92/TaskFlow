import BrandIcon from "./BrandIcon.jsx";

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="TaskFlow, página inicial">
        <span className="brand-mark">
          <BrandIcon />
        </span>
        <span>
          Task<span className="brand-accent">Flow</span>
        </span>
      </a>
      <span className="topbar-label">Seu espaço de produtividade</span>
    </header>
  );
}

export default Header;
