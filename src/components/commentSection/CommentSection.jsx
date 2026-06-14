import React from "react";
import style from "./commentSection.module.css";
import { useEffect, useState } from "react";
import {
  username,
  isLoggedIn,
  currentUser,
} from "../../redux/features/userProfileSlice";
import {
  useDispatch,
  useSelector,
} from "../../../node_modules/react-redux/es/exports";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import {
  allComments,
  commentsStatus,
  getComments,
  manageComments,
  manageReaction,
  postComment,
} from "../../redux/features/commentsSlice";
import {
  Await,
  useNavigate,
} from "../../../node_modules/react-router/dist/index";

export default function CommentSection(props) {
  //states
  const [PostData, setPostData] = useState(props.state.PostData);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  //selectors
  const user = useSelector(username);
  const thisUser = useSelector(currentUser);
  const name = thisUser.details.firstName + " " + thisUser.details.lastName
  const loggedIn = useSelector(isLoggedIn);
  const AllComments = useSelector(allComments);
  const status = useSelector(commentsStatus);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  console.log(thisUser);
  useEffect(() => {
    let commentForThisPost = [];
    if (AllComments && PostData) {
      let commentForThisPost = AllComments.filter(
        (comment) => comment.forPost === PostData.id,
      );
      setComments(commentForThisPost);
    }
  }, [AllComments, PostData]);
  useEffect(() => {
    if (status === "idle") {
      dispatch(getComments());
    }
  }, [status]);

  async function handleReaction(commentId, reactionType) {
    if (!loggedIn || !user) {
      navigate("/login");
      return;
    }

    const comment = comments.find((c) => c.id === commentId);
    if (!comment) return;

    // Create new arrays (immutable way)
    let newLiked = [...(comment.liked || [])];
    let newDisliked = [...(comment.disliked || [])];

    if (reactionType === "like") {
      if (newLiked.includes(user)) {
        newLiked = newLiked.filter((u) => u !== user);
      } else {
        newLiked.push(user);
        newDisliked = newDisliked.filter((u) => u !== user); // remove opposite
      }
    } else if (reactionType === "dislike") {
      if (newDisliked.includes(user)) {
        newDisliked = newDisliked.filter((u) => u !== user);
      } else {
        newDisliked.push(user);
        newLiked = newLiked.filter((u) => u !== user); // remove opposite
      }
    }

    const updatedData = {
      ...comment,
      liked: newLiked,
      disliked: newDisliked,
    };

    try {
      await dispatch(
        manageComments({
          id: commentId,
          updatedData,
        }),
      ).unwrap();

      // Optional: optimistic update for better UX
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? updatedData : c)),
      );
    } catch (error) {
      console.error("Failed to update reaction:", error);
      // Optionally revert optimistic update here
    }

    /*
  for backend
  dispatch(toggleReactionOptimistic({ commentId, user, reactionType })); // instant UI

  dispatch(toggleReaction({ commentId, user, reactionType })) // backend
    .unwrap()
    .catch(() => {
      // revert if failed (optional)
    });

  */
  }
  function passedTime(date) {
    let timeDiff = new Date().getTime() - date;
    let TimeInSeconds = Math.round(timeDiff / 1000);
    let TimeInMinutes = Math.round(timeDiff / (1000 * 60));
    let TimeInHours = Math.round(timeDiff / (1000 * 60 * 60));
    let TimeInDays = Math.round(timeDiff / (1000 * 60 * 60 * 24));

    if (TimeInDays > 0) {
      return TimeInDays + " روز قبل";
    } else if (TimeInHours > 0) {
      return TimeInHours + " ساعت قبل";
    } else if (TimeInMinutes > 0) {
      return TimeInMinutes + " دقیقه قبل";
    } else {
      return TimeInSeconds + " ثانیه قبل";
    }
  }

  console.log(comments);
  return (
    <div>
      <form className={style.commentForm} action="">
        <textarea
          value={commentText}
          onChange={(e) => {
            setCommentText(e.target.value);
          }}
          name="comment"
          placeholder="نظر خود را برای ما بنویسید "
          required
          id=""
          className={style.commentInput}
        ></textarea>
        <button
          onClick={(e) => {
            loggedIn
              ? dispatch(
                  postComment({
                    id: crypto.randomUUID(),
                    commentText: commentText,
                    publishDate: new Date().getTime(),
                    liked: [],
                    disliked: [],
                    replay: {},
                    autor: name,
                    approved: false,
                    forPost: PostData.id,
                  }),
                  e.preventDefault(),
                  alert("نظر شما ثبت و پس از تایید منتشر خواهد شد"),
                  setCommentText(""),
                )
              : navigate("/login");
          }}
          className={style.commentSubmit}
          type="submit"
        >
          ثبت نظر
        </button>
      </form>
      <div className={style.comments}>
        {comments ? (
          comments.map((comment, i) => {
            if (comment.approved) {
              return (
                <div key={i} className={style.comment}>
                  <p className={style.commentAutor}>{comment.autor}</p>
                  <p className={style.commentText}>{comment.commentText}</p>
                  <div className={style.commentFotter}>
                    <p className={style.commentDate}>
                      {passedTime(comment.publishDate)}
                    </p>
                    <div className={style.review}>
                      <div className={style.commentLikes}>
                        <p>{comment.liked.length}</p>
                        <div
                          onClick={() => handleReaction(comment.id, "like")}
                          style={{
                            cursor: "pointer",
                            color: comment.liked?.includes(user)
                              ? "green"
                              : "gray",
                            fontWeight: comment.liked?.includes(user)
                              ? "bold"
                              : "normal",
                          }}
                        >
                          <i className="fa-regular fa-thumbs-up"></i>
                        </div>
                      </div>
                      <div className={style.commentDislikes}>
                        <p>{comment.disliked.length}</p>
                        <div
                          onClick={() => handleReaction(comment.id, "dislike")}
                          style={{
                            cursor: "pointer",
                            color: comment.disliked?.includes(user)
                              ? "red"
                              : "gray",
                            fontWeight: comment.disliked?.includes(user)
                              ? "bold"
                              : "normal",
                          }}
                        >
                          <i className="fa-regular fa-thumbs-down"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  {comment.replay?.replayText && (
                    <div className={style.replay}>
                      <p>پاسخ ادمین :</p>
                      <p>{comment.replay.replayText}</p>
                      <p>{passedTime(comment.replay.publishDate)}</p>
                    </div>
                  )}
                </div>
              );
            }
          })
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
}
/*

import React from "react";
import style from "./commentSection.module.css";
import { useEffect, useState, useCallback } from "react";
import { username, isLoggedIn } from "../../redux/features/userProfileSlice";
import { useDispatch, useSelector } from "react-redux"; // Fixed import
import { selectAllItems } from "../../redux/features/allItemsSlice";
import {
  manageCommentReaction, // Changed to unified thunk
  allComments,
  postComment,
  optimisticLikeToggle,
  optimisticDislikeToggle,
} from "../../redux/features/commentsSlice";
import { useNavigate } from "react-router-dom"; // Fixed import

export default function CommentSection(props) {
  // States
  const [PostData, setPostData] = useState(props.state.PostData);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Selectors
  const user = useSelector(username);
  const allItem = useSelector(selectAllItems);
  const loggedIn = useSelector(isLoggedIn);
  const AllComments = useSelector(allComments);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (AllComments && PostData) {
      const foundItem = AllComments.find(
        (comment) => comment.forPost === PostData.id,
      );
      setComments(foundItem?.comments || []);
    }
  }, [AllComments, PostData]);

  // Handle like/dislike with unified function
  const handleReaction = useCallback(async (commentId, reactionType, currentComment) => {
    if (!loggedIn) {
      navigate("/login");
      return;
    }

    // Optimistic update for immediate feedback
    if (reactionType === 'like') {
      dispatch(optimisticLikeToggle({ commentId, userId: user }));
    } else {
      dispatch(optimisticDislikeToggle({ commentId, userId: user }));
    }

    // Actual API call
    try {
      await dispatch(manageCommentReaction({
        commentId,
        userId: user,
        reactionType,
        currentState: currentComment
      })).unwrap();
    } catch (error) {
      console.error(`Failed to update ${reactionType}:`, error);
      // Optionally revert the optimistic update here
    }
  }, [dispatch, loggedIn, navigate, user]);

  // Handle comment submission
  const handleSubmitComment = useCallback(async (e) => {
    e.preventDefault();
    
    if (!loggedIn) {
      navigate("/login");
      return;
    }
    
    if (!commentText.trim()) {
      return; // Don't submit empty comments
    }
    
    setLoading(true);
    
    try {
      await dispatch(postComment({
        id: crypto.randomUUID(),
        commentText: commentText,
        publishDate: new Date().getTime(),
        liked: [],
        disliked: [],
        replies: [],
        autor: user,
        approved: true, // Changed to true for immediate display (or false if admin approval needed)
        forPost: PostData.id,
      })).unwrap();
      
      setCommentText(""); // Clear only on success
    } catch (error) {
      console.error("Failed to post comment:", error);
    } finally {
      setLoading(false);
    }
  }, [commentText, dispatch, loggedIn, navigate, PostData.id, user]);

  // Format time
  const getPassedTime = useCallback((publishDate) => {
    const timeDiff = new Date().getTime() - publishDate;
    const TimeInSeconds = Math.floor(timeDiff / 1000);
    const TimeInMinutes = Math.floor(timeDiff / (1000 * 60));
    const TimeInHours = Math.floor(timeDiff / (1000 * 60 * 60));
    const TimeInDays = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    
    if (TimeInDays > 0) {
      return TimeInDays + " روز قبل";
    } else if (TimeInHours > 0) {
      return TimeInHours + " ساعت قبل";
    } else if (TimeInMinutes > 0) {
      return TimeInMinutes + " دقیقه قبل";
    } else {
      return TimeInSeconds + " ثانیه قبل";
    }
  }, []);

  // Check if user has already liked/disliked
  const hasUserReacted = useCallback((comment, type) => {
    if (type === 'like') {
      return comment.liked?.includes(user);
    } else {
      return comment.disliked?.includes(user);
    }
  }, [user]);

  return (
    <div>
      <form className={style.commentForm} onSubmit={handleSubmitComment}>
        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          name="comment"
          placeholder="نظر خود را برای ما بنویسید"
          required
          className={style.commentInput}
          disabled={loading}
        />
        <button
          type="submit"
          className={style.commentSubmit}
          disabled={loading || !commentText.trim()}
        >
          {loading ? "در حال ارسال..." : "ثبت نظر"}
        </button>
      </form>
      
      <div className={style.comments}>
        {comments && comments.length > 0 ? (
          comments.map((comment) => {
            if (!comment.approved) return null;
            
            return (
              <div key={comment.id} className={style.comment}>
                <p className={style.commentAutor}>{comment.autor}</p>
                <p className={style.commentText}>{comment.commentText}</p>
                <div className={style.commentFooter}>
                  <p className={style.commentDate}>
                    {getPassedTime(comment.publishDate)}
                  </p>
                  <div className={style.review}>

                    <div className={style.commentLikes}>
                      <p>{comment.liked?.length || 0}</p>
                      <button
                        onClick={() => handleReaction(comment.id, 'like', comment)}
                        className={hasUserReacted(comment, 'like') ? style.active : ''}
                        disabled={loading}
                      >
                        👍
                      </button>
                    </div>
                    

                    <div className={style.commentDislikes}>
                      <p>{comment.disliked?.length || 0}</p>
                      <button
                        onClick={() => handleReaction(comment.id, 'dislike', comment)}
                        className={hasUserReacted(comment, 'dislike') ? style.active : ''}
                        disabled={loading}
                      >
                        👎
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className={style.noComments}>هنوز نظری ثبت نشده است</div>
        )}
      </div>
    </div>
  );
}
*/
