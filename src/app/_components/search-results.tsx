import { Post } from "@/interfaces/post";
import { PostPreview } from "./post-preview";

type Props = {
  posts: Post[];
  query: string;
};

export function SearchResults({ posts, query }: Props) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600 dark:text-gray-400">
          No results found for &quot;{query}&quot;
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
          Try searching with different keywords
        </p>
      </div>
    );
  }

  return (
    <section>
      <h2 className="mb-8 text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
        Search Results
      </h2>
      <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
        Found {posts.length} {posts.length === 1 ? "post" : "posts"} for
        &quot;{query}&quot;
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-32 gap-y-20 md:gap-y-32 mb-32">
        {posts.map((post) => (
          <PostPreview
            key={post.slug}
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            slug={post.slug}
            excerpt={post.excerpt}
          />
        ))}
      </div>
    </section>
  );
}

