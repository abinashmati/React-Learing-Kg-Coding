import { createContext, useReducer } from "react";

export const PostListContext = createContext({
  postList: [],
  createPost: () => {},
  deletePost: () => {},
});

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going To Mumbai",
    body: "Hi Friends I am going to Mumbai for my vacations. Hope to enjoy a lot. peace ot.",
    reactions: 2,
    userId: "user-9",
    tags: ["Vacation", "Mumbai", "Enjoying"],
  },
  {
    id: "2",
    title: "Got pass from B-Tech",
    body: "Passed after 4 years. Hard to believe",
    reactions: 15,
    userId: "user-12",
    tags: ["Graduating", "Unbelievable"],
  },
];

const postListReducer = (currentPostList, action) => {
  let postList = currentPostList;
  if (action.type === "DELETE_POST") {
    let newPostList = currentPostList.filter(
      (post) => post.id !== action.payload.postId
    );

    postList = newPostList;
  } else if (action.type === "CREATE_POST") {
    let newPostList = [action.payload, ...currentPostList];

    postList = newPostList;
  }
  return postList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST
  );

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

  return (
    <PostListContext.Provider
      value={{
        postList: postList,
        createPost: createPost,
        deletePost: deletePost,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;
