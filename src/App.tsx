import { useState } from "react";
import CreatePost from "./components/CreatePost";
import PostCard from "./components/PostCard";

interface Post {
  id: number;
  title: string;
  content: string;
}

function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Welcome to the Forum",
      content: "This is the first post in our simple forum!",
    },
  ]);

  const addPost = (title: string, content: string) => {
    const newPost: Post = {
      id: posts.length + 1,
      title,
      content,
    };

    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Simple Forum
        </h1>

        <CreatePost onAddPost={addPost} />

        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              id={post.id}
              title={post.title}
              content={post.content}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;