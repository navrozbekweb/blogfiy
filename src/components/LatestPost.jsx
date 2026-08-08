import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import PostGridSkeleton from "./PostGridSkeleton";
import Button from "./Button";
import { ArrowRightIcon } from "../assets/icons";
import { getPosts } from "../services/postServices";
import { mapPost } from "../data/postMeta";

function LatestPost({ limit = 3 }) {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    setIsLoading(true);
    getPosts()
      .then((res) => {
        if (isCancelled) return;
        setPosts(res.data.slice(0, limit).map(mapPost));
      })
      .catch(() => {
        if (!isCancelled) setPosts([]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [limit]);

  return (
    <section className="py-16 sm:py-[72px]">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display font-semibold text-[28px] sm:text-4xl">Latest Posts</h2>
            <p className="mt-2.5 text-muted leading-relaxed">Check out our most recent articles</p>
          </div>
          <Button to="/posts" variant="outline" icon={ArrowRightIcon}>
            View All
          </Button>
        </div>

        {isLoading ? (
          <PostGridSkeleton count={limit} />
        ) : posts.length === 0 ? (
          <p className="text-muted py-10">Postlarni yuklab bo'lmadi. Birozdan so'ng qayta urinib ko'ring.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <PostCard key={post.id} {...post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default LatestPost;
