import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPostById, getPosts } from "../services/postServices";
import { mapPost, ACCENT_BG } from "../data/postMeta";
import { ArrowRightIcon, CalendarIcon, ClockIcon } from "../assets/icons";

function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [more, setMore] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    setIsLoading(true);
    setNotFound(false);
    getPostById(slug)
      .then((res) => {
        if (isCancelled) return;
        setPost(mapPost(res.data));
      })
      .catch(() => {
        if (!isCancelled) setNotFound(true);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    let isCancelled = false;
    getPosts()
      .then((res) => {
        if (isCancelled) return;
        const others = res.data.map(mapPost).filter((p) => String(p.id) !== String(slug));
        setMore(others.slice(0, 3));
      })
      .catch(() => {
        if (!isCancelled) setMore([]);
      });
    return () => {
      isCancelled = true;
    };
  }, [slug]);

  if (isLoading) {
    return <div className="py-32 text-center text-muted">Yuklanmoqda…</div>;
  }

  if (notFound || !post) {
    return (
      <section className="py-24 sm:py-32 text-center">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-primary mb-3">404</p>
          <h2 className="font-display font-semibold text-[30px]">That page hasn't been written yet</h2>
          <p className="text-muted mt-3.5 mb-7">The post you're looking for doesn't exist, or it moved.</p>
          <Link to="/" className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full bg-primary text-white">
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <article>
        <div className="max-w-[760px] mx-auto px-5 sm:px-8 pt-10 sm:pt-12">
          <Link to="/posts" className="inline-flex items-center gap-2 text-muted hover:text-primary font-semibold text-sm mb-6">
            <ArrowRightIcon className="w-3.5 h-3.5 rotate-180" /> <span>Back to all posts</span>
          </Link>
          <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-primary mb-3">{post.category}</p>
          <h1 className="font-display font-semibold text-[32px] sm:text-5xl mb-4">{post.title}</h1>
          <div className="flex gap-5 flex-wrap text-muted text-sm mt-1">
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="w-4 h-4" />
              {post.readTime}
            </span>
            <span>{post.author}</span>
          </div>
        </div>

        <div className={`mx-auto mt-9 max-w-[1180px] h-[220px] sm:h-[340px] rounded-[28px] ${ACCENT_BG[post.accent] || ""}`} />

        <div className="max-w-[720px] mx-auto px-5 sm:px-8 pt-10 flex flex-col gap-5">
          {post.body.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "font-display text-xl text-ink leading-relaxed"
                  : "text-[17.5px] text-ink-soft leading-relaxed"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      {more.length > 0 && (
        <section className="py-16 sm:py-[72px]">
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <h2 className="font-display font-semibold text-[28px] sm:text-4xl mb-10">More to read</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {more.map((p) => (
                <PostCard key={p.id} {...p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default PostDetail;
