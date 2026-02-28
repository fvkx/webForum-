interface Post {
    id: number;
    title: string;
    content: string;
  }
  
  const PostCard = ({ id, title, content }: Post) => {
    return (
      <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-2">{content}</p>
        <div className="text-sm text-gray-400 mt-3">Post ID: {id}</div>
      </div>
    );
  };
  
  export default PostCard;