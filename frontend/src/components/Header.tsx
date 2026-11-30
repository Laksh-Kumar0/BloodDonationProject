import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/logo.svg?react";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/donor/register", label: "Donate" },
  { path: "/receiver/request", label: "Request" },
  { path: "/login", label: "Login" }
];

const Header = () => (
  <header className="header">
    <div className="layout-grid header__inner">
      <Link to="/" className="header__brand">
        <Logo />
        <div>
          <strong>LifeLine</strong>
          <small>Blood Bank</small>
        </div>
      </Link>
      <nav className="header__nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `header__link ${isActive ? "header__link--active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
);

export default Header;

