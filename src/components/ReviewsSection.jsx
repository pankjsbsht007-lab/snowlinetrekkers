import { Star, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import ReviewCard from "./ReviewCard";
import { reviews, reviewSummary, googleReviewsSearchUrl } from "../data/reviews";
import SectionHeading from "./SectionHeading";

export default function ReviewsSection() {
  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <SectionHeading
            align="left"
            eyebrow="Google Reviews"
            title="What Our Travellers Say"
            className="mb-0"
          />
          <Reveal className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="font-display text-2xl text-navy-900">
              {reviewSummary.rating.toFixed(1)}
            </span>
            <span className="text-sm text-navy-700/70">on {reviewSummary.source}</span>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 100}>
              <ReviewCard review={review} />
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={googleReviewsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 hover:border-blue-500 hover:bg-blue-50 text-navy-900 font-semibold px-7 py-3.5 transition-colors"
          >
            View All Reviews on Google
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
