export default function BlogContentBlock({ block }) {
  if (block.type === "text") {
    if (!block.text) return null;
    return <p className="text-navy-700/85 leading-relaxed">{block.text}</p>;
  }

  if (block.type === "image") {
    if (!block.src) return null; // no image supplied yet — render nothing, no error
    return (
      <figure>
        <img
          src={block.src}
          alt={block.caption || ""}
          loading="lazy"
          className="w-full h-auto rounded-2xl object-cover"
        />
        {block.caption && (
          <figcaption className="text-xs text-navy-700/60 text-center mt-2">
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return null; // unknown block type — fail silently rather than crash
}