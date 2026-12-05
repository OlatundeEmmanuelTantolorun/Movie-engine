import { useState } from "react";
import { FiStar } from "react-icons/fi";

const ReviewCard = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const content = review.content || "";
  const isLong = content.length > 380;
  const rating = review.author_details?.rating;

  return (
    <div className="bg-neutral-900/60 rounded-xl p-5 border border-neutral-800/80">
      <div className="flex justify-between items-center gap-3 mb-3">
        <h3 className="font-semibold text-neutral-200 truncate">{review.author || "Anonymous"}</h3>
        <span className="flex shrink-0 items-center gap-1 text-xs text-yellow-400 bg-neutral-800 px-2.5 py-1 rounded-full border border-neutral-700">
          <FiStar size={12} />
          {rating ?? "N/A"}
        </span>
      </div>
      <p className={`text-neutral-400 text-sm leading-relaxed whitespace-pre-line ${expanded ? "" : "line-clamp-5"}`}>
        {content}
      </p>
      {isLong && (
        <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-3 text-xs font-semibold text-red-400 hover:text-red-300 cursor-pointer">
          {expanded ? "Show less" : "Read full review"}
        </button>
      )}
    </div>
  );
};

const ReviewsSection = ({ reviews = [], noun = "title" }) => (
  <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 border-t border-neutral-900">
    <h2 className="text-2xl font-bold mb-6 text-neutral-100">Reviews</h2>
    {reviews.length === 0 ? (
      <p className="text-neutral-500 text-sm">No reviews available for this {noun} yet.</p>
    ) : (
      <div className="space-y-4">
        {reviews.slice(0, 5).map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    )}
  </section>
);

export default ReviewsSection;
