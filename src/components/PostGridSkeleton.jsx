function PostGridSkeleton({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-line overflow-hidden animate-pulse">
          <div className="aspect-[16/10] bg-line" />
          <div className="p-6 space-y-3">
            <div className="h-3 w-24 bg-line rounded" />
            <div className="h-5 w-4/5 bg-line rounded" />
            <div className="h-4 w-full bg-line rounded" />
            <div className="h-4 w-2/3 bg-line rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostGridSkeleton;
