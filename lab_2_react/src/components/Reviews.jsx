import { useEffect, useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
        const data = await response.json();
        setReviews(data);
      } catch (err) {
        console.log(err);
        setError("Не вдалося завантажити відгуки");
      } finally {
        setLoading(false);
      }
    }

    loadReviews();
  }, []);

  return (
    <section className="mb-6 rounded-2xl bg-white p-6 shadow transition-colors duration-300 dark:bg-slate-800">
      <h2 className="mb-4 text-2xl font-bold text-blue-700 dark:text-blue-400">Відгуки</h2>

      {loading && <p>Завантаження...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-lg border border-slate-200 p-4 transition-colors duration-300 dark:border-slate-700"
            >
              <p className="font-semibold">{review.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{review.email}</p>
              <p className="mt-2 text-sm">{review.body}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;