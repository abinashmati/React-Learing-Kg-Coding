import { useContext } from "react";
import Post from "./Post";
import { PostListContext } from "../store/Post-List-Store";
import WelcomeMessage from "./WelcomeMessage";

const PostList = () => {
  const { postList, createInitialPosts } = useContext(PostListContext);

  const handleGetPostsClick = () => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => createInitialPosts(data.posts));
  };

  return (
    <>
      {postList.length === 0 && (
        <WelcomeMessage handleGetPostsClick={handleGetPostsClick} />
      )}
      {postList.map((post) => (
        <Post key={post.id} post={post}></Post>
      ))}
    </>
  );
};
export default PostList;
