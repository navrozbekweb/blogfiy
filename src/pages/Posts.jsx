import { useEffect, useMemo, useState } from "react";
import Hero from "../components/Hero";
import Input from "../components/Input";
import PostCard from "../components/PostCard";
import PostGridSkeleton from "../components/PostGridSkeleton";
import { getPosts } from "../services/postServices";
import { mapPost } from "../data/postMeta";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let isCancelled = false;

    setIsLoading(true);
    getPosts()
      .then((res) => {
        if (isCancelled) return;
        setPosts(res.data.map(mapPost));
        setHasError(false);
      })
      .catch(() => {
        if (!isCancelled) setHasError(true);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery = !q || post.title.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, category, query]);

  return (
    <>
      <Hero
        eyebrow={isLoading ? "Loading…" : `${posts.length} articles and counting`}
        title="All Posts"
        description="Every story on Blogify, from every writer, in one place."
      />
      <section className="pb-16 sm:pb-[72px]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          {!isLoading && !hasError && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between mb-8">
              <div className="flex gap-2.5 flex-wrap" role="tablist" aria-label="Filter posts by category">
                {categories.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={c === category}
                    onClick={() => setCategory(c)}
                    className={`text-sm font-semibold px-4.5 py-2 rounded-full border transition ${
                      c === category
                        ? "bg-primary border-primary text-white"
                        : "bg-white border-line text-ink-soft hover:border-primary hover:text-primary"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <Input
                type="search"
                placeholder="Search posts..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="sm:w-64"
                aria-label="Search posts"
              />
            </div>
          )}

          {isLoading && <PostGridSkeleton count={6} />}

          {!isLoading && hasError && (
            <p className="text-muted py-10">
              Postlarni yuklab bo'lmadi — internetni tekshiring va sahifani yangilang.
            </p>
          )}

          {!isLoading && !hasError && filtered.length === 0 && (
            <p className="text-muted py-10">Hech narsa topilmadi — boshqa kalit so'z yoki kategoriya bilan urinib ko'ring.</p>
          )}

          {!isLoading && !hasError && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;
