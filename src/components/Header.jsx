import { Link } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import Logo from "./Logo.jsx";
import { profile } from "../utils/data.js";

export default function Header() {
  return (
    <header className="header">
      <div className="header-row wrap">
        <Link to="/" className="brand">
          <Logo className="brand-mark" />
          <span>{profile.name}</span>
        </Link>
        <span className="brand-role">{profile.role}</span>
      </div>
      <Navigation />
    </header>
  );
}
