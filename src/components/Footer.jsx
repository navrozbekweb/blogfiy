import { Link } from "react-router-dom";
import { FeatherIcon } from "../assets/icons";

function Footer() {
  return (
    <div className="border-t border-line bg-white mt-10">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-10 py-12 sm:py-14">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 font-display font-semibold text-xl text-ink">
            <FeatherIcon className="w-5 h-5 text-primary" />
            <span>Blogify</span>
          </Link>
          <p className="mt-3.5 text-muted text-[14.5px] leading-relaxed max-w-[34ch]">
            Create, read, and inspire. Discover amazing stories written by talented creators from around the world.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-4">Quick Links</h4>
          <Link to="/" className="block text-muted text-[14.5px] mb-2.5 hover:text-primary">
            Home
          </Link>
          <Link to="/posts" className="block text-muted text-[14.5px] mb-2.5 hover:text-primary">
            Posts
          </Link>
          <Link to="/login" className="block text-muted text-[14.5px] mb-2.5 hover:text-primary">
            Login
          </Link>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-4">Connect</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-primary-tint text-primary flex items-center justify-center text-[13px] font-bold">𝕏</a>
            <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-full bg-primary-tint text-primary flex items-center justify-center text-[13px] font-bold">GH</a>
            <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-primary-tint text-primary flex items-center justify-center text-[13px] font-bold">in</a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 py-5 text-muted text-[13.5px]">
          © 2026 Blogify. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default Footer;
