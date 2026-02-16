export default function HomePage() {
  return (
    <div className="text-center">

      <h1 className="text-3xl font-bold mb-4">
        Welcome to Next App Router Assignment
      </h1>

      <p className="text-gray-700 mb-6">
        This is the homepage.
      </p>

      <a
        href="/posts"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        View Posts
      </a>

    </div>
  );
}
