
import NewsCard from "./NewsCard";

function NewsSection({ title, articles = [], link }) {

  return (

    <section className="py-10 border-b border-gray-300">

      <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-6">

        <h2 className="text-3xl font-bold">
          {title}
        </h2>

        {link && (

          <a
            href={link}
            className="text-xs font-bold uppercase text-red-700"
          >
            More {title} →
          </a>

        )}

      </div>

      {articles.length === 0 ? (

        <p className="text-gray-500 py-5">
          No {title.toLowerCase()} news available.
        </p>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          {/* Main news */}

          <div className="lg:col-span-2">

            <NewsCard
              article={articles[0]}
              featured={true}
            />

          </div>

          {/* Other news */}

          <div className="flex flex-col gap-6">

            {articles.slice(1, 4).map((article, index) => (

              <article
                key={`${article.url}-${index}`}
                className="border-b border-gray-300 pb-5"
              >

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <p className="text-xs text-red-700 uppercase font-bold mb-2">
                    {article.source?.name || title}
                  </p>

                  <h3 className="text-lg font-bold leading-6 hover:text-red-700">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {article.description}
                  </p>

                </a>

              </article>

            ))}

          </div>

        </div>

      )}

    </section>

  );

}

export default NewsSection;
