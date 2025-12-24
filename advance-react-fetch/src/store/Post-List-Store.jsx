import { createContext, useReducer } from "react";

export const PostListContext = createContext({
  postList: [],
  createPost: () => {},
  createInitialPosts: () => {},
  deletePost: () => {},
});

const postListReducer = (currentPostList, action) => {
  let newPostList = currentPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currentPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "CREATE_POST") {
    newPostList = [action.payload, ...currentPostList];
  } else if (action.type === "CREATE_INITIAL_POSTS") {
    let posts = action.payload.posts.map((post) => ({
      id: post.id,
      title: post.title,
      body: post.body,
      reactions: post.reactions.likes,
      userId: post.userId,
      tags: post.tags,
    }));

    newPostList = posts;
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const createPost = (userId, postTitle, postBody, reactions, tags) => {
    let createPostAction = {
      type: "CREATE_POST",
      payload: {
        id: Date.now,
        title: postTitle,
        body: postBody,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    };
    dispatchPostList(createPostAction);
  };

  const deletePost = (postId) => {
    let deletePostAction = { type: "DELETE_POST", payload: { postId: postId } };
    dispatchPostList(deletePostAction);
  };

  const createInitialPosts = (posts) => {
    let createInitialPostsAction = {
      type: "CREATE_INITIAL_POSTS",
      payload: {
        posts: posts,
      },
    };
    dispatchPostList(createInitialPostsAction);
  };

  return (
    <PostListContext.Provider
      value={{
        postList: postList,
        createPost: createPost,
        createInitialPosts: createInitialPosts,
        deletePost: deletePost,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;
