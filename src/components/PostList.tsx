import { PostProps } from "@/types/types";
import PostCard from "./PostCard";

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

const PostList = async () => {
  const data: PostProps[] = await getData();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Users Directory
          </h1>
          <p className="text-gray-600">Showing {data.length} users</p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>

        {/* Empty State */}
        {data.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">👥</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No users found
            </h3>
            <p className="text-gray-500">
              There are no users to display at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostList;
