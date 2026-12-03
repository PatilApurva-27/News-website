
function BreakingNews({ articles = [] }) {

  const headlines = articles.filter(
    (article) => article?.title
  );

  if (headlines.length === 0) return null;

  return (

    <div className="bg-[#191919] text-white flex items-center overflow-hidden">

      <div className="bg-red-700 px-5 py-4 text-xs font-bold uppercase tracking-widest shrink-0">
        Live
      </div>

      <div className="overflow-hidden whitespace-nowrap flex-1">

        <div className="flex w-max animate-marquee">

          {[...headlines, ...headlines].map((article, index) => (

            <span
              key={`${article.url}-${index}`}
              className="px-8 text-sm"
            >
              <span className="text-red-400 mr-2">●</span>
              {article.title}
            </span>

          ))}

        </div>

      </div>

    </div>

  );
}

export default BreakingNews;
