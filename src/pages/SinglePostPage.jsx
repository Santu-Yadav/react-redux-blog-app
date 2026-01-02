import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom"; // 1. Added this import

import { fetchPost, postSelector } from "../slices/post.js";
import { fetchComments, commentsSelector } from "../slices/comments.js";

import { Post } from "../components/Post.jsx";
import { Comment } from "../components/Comment.jsx";

const SinglePostPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const {
    post,
    loading: postLoading,
    hasErrors: postHasErrors,
  } = useSelector(postSelector);
  const {
    comments,
    loading: commentsLoading,
    hasErrors: commentsHasErrors,
  } = useSelector(commentsSelector);

  useEffect(() => {
    dispatch(fetchComments(id));
    dispatch(fetchPost(id));
  }, [dispatch, id]);

  const renderPost = () => {
    if (postLoading) return <p>Loading post...</p>;
    if (postHasErrors) return <p>Unable to display post.</p>;

    return <Post post={post} />;
  };

  const renderComments = () => {
    if (commentsLoading) return <p>Loading comments...</p>;
    if (commentsHasErrors) return <p>Unable to display comments.</p>;

    return comments.map((comment) => (
      <Comment key={comment.id} comment={comment} />
    ));
  };

  return (
    <section>
      {renderPost()}
      <h2>Comments</h2>
      {renderComments()}
    </section>
  );
};

export default SinglePostPage;
