import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import BlogCard from "../components/BlogCard";
import Reveal from "../components/Reveal";
import { blogPosts } from "../data/blog";

const categories = ["All Posts", ...Array.from(new Set(blogPosts.map((p) => p.category)))];

export default function Blog() {
  const [filter, setFilter] = useState("All Posts");

  const filtered = useMemo(
    () => (filter === "All Posts" ? blogPosts : blogPosts.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="pt-40 pb-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading eyebrow="From the Trail" title="My Blog"
            description="Trip recaps, route notes, and updates from recent treks and expeditions." />
        </Reveal>

        <Reveal className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                filter === c ? "bg-blue-600 border-blue-600 text-white shadow-sm" : "border-blue-200 text-navy-800 hover:border-blue-400 hover:bg-blue-50"
              }`}>
              {c}
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 6) * 80}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}