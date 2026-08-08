import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "./Button";
import MenuBar from "./MenuBar";
import { FeatherIcon, MenuIcon, XIcon } from "../assets/icons";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/posts", label: "Posts" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative sticky top-0 z-20 bg-paper/85 backdrop-blur border-b border-line">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 font-display font-semibold text-xl text-ink">
          <FeatherIcon className="w-5 h-5 text-primary" />
          <span>Blogify</span>
        </Link>

        <nav className="hidden sm:flex gap-8">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative py-1 font-medium ${
                  isActive
                    ? "text-ink after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:bg-primary after:rounded-full"
                    : "text-ink-soft hover:text-ink"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden sm:block">
          <Button to="/login" variant="primary" size="sm">
            Login
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="sm:hidden w-10 h-10 rounded-full bg-primary-tint text-primary flex items-center justify-center"
        >
          {isMenuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      <MenuBar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} links={LINKS} />
    </div>
  );
}

export default Navbar;
