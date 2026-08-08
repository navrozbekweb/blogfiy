import { Link } from "react-router-dom";
import { CalendarIcon, ArrowRightIcon } from "../assets/icons";
import { ACCENT_BG } from "../data/postMeta";

function PostCard({ slug, category, accent, date, title, excerpt }) {
  return (
    <article className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col transition hover:-translate-y-1 hover:shadow-card">
      <Link to={`/posts/${slug}`} className={`block aspect-[16/10] relative p-4 ${ACCENT_BG[accent] || ""}`}>
        <span className="inline-block bg-white/90 text-ink text-xs font-bold px-3 py-1.5 rounded-full">
          {category}
        </span>
      </Link>
      <div className="p-6 flex flex-col gap-2.5 flex-1">
        <p className="flex items-center gap-1.5 text-[13px] text-muted">
          <CalendarIcon className="w-3.5 h-3.5" /> <span>{date}</span>
        </p>
        <h3 className="text-xl font-semibold leading-tight">
          <Link to={`/posts/${slug}`} className="hover:text-primary transition">
            {title}
          </Link>
        </h3>
        <p className="text-muted text-[14.5px] leading-relaxed flex-1">{excerpt}</p>
        <Link to={`/posts/${slug}`} className="inline-flex items-center gap-1.5 text-primary font-semibold text-[14.5px] mt-1">
          Read more <ArrowRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
