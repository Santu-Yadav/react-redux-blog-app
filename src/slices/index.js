import { combineReducers } from "redux";

import postsReducer from "./postss";
import postReducer from "./post";
import commentsReducer from "./comments";

const rootReducer = combineReducers({
  postss: postsReducer,
  comments: commentsReducer,
  post: postReducer,
});

export default rootReducer;
