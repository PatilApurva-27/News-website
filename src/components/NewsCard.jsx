
function NewsCard({ article, featured = false }) {

  if (!article) return null;

  const image =
    article.image ||
    "https://placehold.co/800x500?text=The+digitaly";

  return (

    <article className="news-card group">

      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
      >

        <div className="overflow-hidden bg-gray-200">

          <img
            src={image}
            alt={article.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/800x500?text=News";
            }}
            className={`news-image w-full object-cover ${
              featured ? "h-87.5 md:h-115" : "h-52"
            }`}
          />

        </div>

        <div className="mt-3">

          <p className="text-[11px] text-red-700 uppercase font-bold tracking-widest mb-2">
            {article.source?.name || "DIGITALY"}
          </p>

          <h3
            className={`font-bold leading-snug group-hover:text-red-700 ${
              featured
                ? "text-2xl md:text-4xl"
                : "text-lg md:text-xl"
            }`}
          >
            {article.title}
          </h3>

          <p className="text-sm text-gray-600 mt-3 leading-6 line-clamp-3">
            {article.description || "Read the latest news and updates."}
          </p>

          <div className="text-xs text-gray-500 mt-4">

            {article.publishedAt
              ? new Date(article.publishedAt).toLocaleDateString()
              : "Latest News"}

          </div>

        </div>

      </a>

    </article>

  );
}

export default NewsCard;
