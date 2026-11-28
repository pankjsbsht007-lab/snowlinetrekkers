import { NavLink } from "react-router-dom";
import { Calendar, ArrowUpRight } from "lucide-react";

export default function BlogCard({ post }) {
  return (
    <NavLink
      to={`/blog/${post.slug}`}
      className="group flex flex-col h-full rounded-[1.4rem] bg-white border border-blue-100/80 shadow-[0_2px_16px_-6px_rgba(10,26,61,0.1)] hover:shadow-[0_24px_50px_-16px_rgba(10,26,61,0.28)] hover:-translate-y-1.5 transition-all duration-500 ease-out overflow-hidden"
    >
      {post.coverImage && (
        <div className="relative h-52 overflow-hidden shrink-0">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.1] transition-transform duration-[1200ms] ease-out"
          />
        </div>
      )}
      <div className="p-6 flex flex-col grow">
        <div className="flex items-center gap-3 text-xs text-navy-700/60 mb-2">
          <span className="flex items-center gap-1.5"><Calendar size={12} />{post.date}</span>
          {post.category && (
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-semibold">{post.category}</span>
          )}
        </div>
        <h3 className="font-display text-xl text-black">{post.title}</h3>
        <p className="text-sm text-black/75 leading-relaxed mt-2.5">{post.excerpt}</p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 mt-auto pt-5 group-hover:gap-2 transition-all">
          Continue Reading
          <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </div>
    </NavLink>
  );
}
