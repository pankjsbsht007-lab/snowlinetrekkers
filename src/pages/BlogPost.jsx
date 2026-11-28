import { useParams } from "react-router-dom";
import { Calendar } from "lucide-react";
import Reveal from "../components/Reveal";
import BlogContentBlock from "../components/BlogContentBlock";
import CTASection from "../components/CTASection";
import NotFound from "./NotFound";
import { getBlogPostBySlug } from "../data/blog";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) return <NotFound />;

  const blocks = post.body || [];

  return (
    <div>
      <section className="pt-40 pb-16 px-5 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="flex items-center gap-3 text-sm text-navy-700/60 mb-4">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {post.date}
              </span>
              {post.category && (
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 font-semibold text-xs">
                  {post.category}
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl text-navy-900 leading-tight">
              {post.title}
            </h1>
          </Reveal>

          {post.coverImage && (
            <Reveal delay={100} className="mt-8 rounded-2xl overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
            </Reveal>
          )}

          <Reveal delay={150} className="mt-10 space-y-6">
            {blocks.map((block, i) => (
              <BlogContentBlock key={i} block={block} />
            ))}
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Ready to Plan Your Own Trek?"
        subtitle="Reach out and we'll help you put together your next Himalayan adventure."
      />
    </div>
  );
}