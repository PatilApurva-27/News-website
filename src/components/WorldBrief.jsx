
function WorldBrief({ articles = [] }) {

  return (

    <section className="border-b border-gray-300 py-8">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          World in Brief
        </h2>

        <span className="text-xs text-red-700 font-bold uppercase">
          Global Updates
        </span>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

        {articles.slice(0, 5).map((article, index) => (

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            key={`${article.url}-${index}`}
            className="border-l-2 border-gray-300 pl-4 hover:border-red-700"
          >

            <p className="text-xs text-red-700 font-bold mb-3">
              {article.source?.name || "World News"}
            </p>

            <h3 className="font-bold text-base leading-6 hover:text-red-700">
              {article.title}
            </h3>

          </a>

        ))}

      </div>

      {articles.length === 0 && (

        <p className="text-gray-500 text-sm">
          No world updates available.
        </p>

      )}

    </section>

  );

}

export default WorldBrief;
