
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getNewsById } from "../../services/newsService";

function NewsDetails() {
  const { id } = useParams();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const data = await getNewsById(id);
        if (!data || String(data.status || "").toLowerCase() !== "published") {
          setArticle(null);
        } else {
          setArticle(data);
        }
      } catch (err) {
        setError("Unable to fetch article details.");
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) {
    return <p className="p-8 text-center">Loading article...</p>;
  }

  if (error || !article) {
    return (
      <p className="p-8 text-center text-red-600">
        {error || "Article not found."}
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-6">


        <img
          src={article.image}
          alt={article.title}
          className="w-full h-72 object-cover rounded-lg mt-5"
        />

        <div className="mt-6">

          <span className="text-sm font-semibold text-red-700">
            {article.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            {article.title}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-4">
            <span>Author: {article.author}</span>
            <span>Date: {article.createdAt}</span>
            <span>Language: {article.language}</span>
            <span>Status: {article.status}</span>
          </div>

          <p className="text-lg font-medium text-gray-700 mt-6">
            {article.description}
          </p>

          <div className="mt-6 text-gray-700 leading-8 whitespace-pre-line">
            {article.content}
          </div>

        </div>
      </div>
    </div>
  );
}

export default NewsDetails;
