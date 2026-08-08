import { NavLink } from "react-router-dom";
import Button from "./Button";

function MenuBar({ isOpen, onClose, links }) {
  return (
    <div
      className={`sm:hidden absolute left-0 right-0 top-full bg-white border-b border-line shadow-card origin-top transition-all duration-200 ${
        isOpen ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-95 pointer-events-none"
      }`}
    >
      <nav className="flex flex-col px-5 sm:px-8 py-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `py-3 text-[15px] font-medium border-b border-line last:border-b-0 ${
                isActive ? "text-primary" : "text-ink-soft"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-5 sm:px-8 pb-5 pt-2">
        <Button to="/login" variant="primary" onClick={onClose} className="w-full">
          Login
        </Button>
      </div>
    </div>
  );
}

export default MenuBar;
