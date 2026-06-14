import style from "./managecoms.module.css";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"; // Fixed import
import { useNavigate } from "react-router-dom"; // Fixed import
import {
  allComments,
  commentsStatus,
  getComments,
  manageComments,
  deleteComments,
} from "../../../redux/features/commentsSlice";
import { selectAllItems } from "../../../redux/features/allItemsSlice";
import Post from "../../post/Post";

export default function ManageComments() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [fetchErr, setFetchErr] = useState(false);
  const [replayMessage, setReplayMessage] = useState("");
  const [replaySection, setReplaySection] = useState({
    selected: false,
    comment: null,
  });

  const status = useSelector(commentsStatus);
  const items = useSelector(selectAllItems);
  const comments = useSelector(allComments);
  const [lastCheck, setLastCheck] = useState({ show: false, commentId: null });

  useEffect(() => {
    if (status === "idle") {
      dispatch(getComments());
    }
  }, [status, dispatch]);

  useEffect(() => {
    setLoading(status === "loading");
  }, [status]);

  const handleApproval = async (comment) => {
    setLoading(true);
    let newComment = { ...comment, approved: !comment.approved };
    try {
      await dispatch(
        manageComments({ id: comment.id, updatedData: newComment }),
      ).unwrap(); // Added .unwrap()
    } catch (error) {
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const deleteComment = async (comment) => {
    setLoading(true);
    try {
      await dispatch(deleteComments(comment.id)).unwrap(); // Added .unwrap()
      setLastCheck({ show: false, commentId: null });
    } catch (error) {
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const post = async (id) => {
    try {
      const item = items?.find((item) => item.id === id);
      if (item) {
        navigate("/product", { state: { item } });
      } else {
        alert("پست پیدا نشد");
      }
    } catch {
      alert("پست پیدا نشد");
    }
  };

  const submitReplay = async () => {
    // Validation
    if (!replayMessage.trim()) {
      alert("لطفا متن پاسخ را وارد کنید");
      return;
    }

    if (!replaySection.comment) {
      alert("خطا: کامنتی برای پاسخ وجود ندارد");
      return;
    }

    let comment = replaySection.comment;
    let replay = {
      publishDate: new Date().getTime(),
      replayText: replayMessage.trim(),
    };

    let newComment = { ...comment, replay: replay };
    setLoading(true);

    try {
      await dispatch(
        manageComments({ id: comment.id, updatedData: newComment }),
      ).unwrap(); // Added .unwrap() and fixed function call

      // Clear the replay section on success
      setReplaySection({
        selected: false,
        comment: null,
      });
      setReplayMessage(""); // Clear the message
    } catch (error) {
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const deleteReplay = async (comment) => {
    // Check if replay exists
    if (!comment.replay || !comment.replay.replayText) {
      return;
    }

    // Confirm deletion
    if (!window.confirm("آیا از حذف پاسخ اطمینان دارید؟")) {
      return;
    }

    let newComment = { ...comment, replay: {} };
    setLoading(true);

    try {
      await dispatch(
        manageComments({ id: comment.id, updatedData: newComment }),
      ).unwrap(); // Added .unwrap()
    } catch (error) {
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const getPassedTime = (publishDate) => {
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
  };
  return (
    <>
      <div className={style.manageCommentsWrapper}>
        <div className={style.comments}>
          {fetchErr && (
            <div className={style.fetchErr}>
              خطایی رخ داده است، لطفا مجددا تلاش کنید
            </div>
          )}

          {comments?.map((comment, i) => {
            return (
              <div key={comment.id || i} className={style.comment}>
                <div className={style.commentRow}>
                  <p className={style.autor}>{comment.autor}</p>
                  <p className={style.date}>
                    {getPassedTime(comment.publishDate)}
                  </p>
                </div>

                <div className={style.commentRow}>
                  <p className={style.commentText}>{comment.commentText}</p>
                  <div className={style.commentManage}>
                    {/* Approval button */}
                    <p
                      onClick={() => handleApproval(comment)}
                      style={
                        comment.approved
                          ? {
                              color: "#209912ff",
                              borderColor: "#209912ff",
                              cursor: "pointer",
                            }
                          : { cursor: "pointer" }
                      }
                      className={style.approval}
                    >
                      {comment.approved ? "منتشر شده" : "در انتظار تایید"}
                    </p>

                    {/* Delete button */}
                    <p
                      onClick={(e) => {
                        e.stopPropagation();
                        setLastCheck({ show: true, commentId: comment.id });
                      }}
                      className={style.delete}
                      style={{ cursor: "pointer" }}
                    >
                      حذف کامنت
                    </p>
                  </div>
                </div>

                {lastCheck.show && lastCheck.commentId === comment.id && (
                  <div className={style.lastCheckWrapper}>
                    <div className={style.lastCheck}>
                      کامنت برای همیشه حذف شود ؟
                      <div className={style.buttons}>
                        <button
                          onClick={async (e) => {
                            e.stopPropagation();
                            await deleteComment(comment);
                          }}
                        >
                          بله
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setLastCheck({ show: false, commentId: null });
                          }}
                        >
                          بازگشت
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <p
                  onClick={() => post(comment.forPost)}
                  className={style.postLink}
                  style={{ cursor: "pointer" }}
                >
                  مشاهده پست
                </p>

                {/* Reply button */}
                <p
                  style={
                    !comment.approved
                      ? {
                          background: "gray",
                          color: "black",
                          cursor: "not-allowed",
                        }
                      : { cursor: "pointer" }
                  }
                  onClick={() => {
                    if (!comment.approved) return;
                    setReplaySection({
                      selected: true,
                      comment: comment,
                    });
                    setReplayMessage(comment.replay?.replayText || "");
                  }}
                  className={style.replay}
                >
                  {comment.replay?.replayText ? "ویرایش پاسخ" : "ثبت پاسخ"}
                </p>

                {comment.replay?.replayText && (
                  <p
                    onClick={() => deleteReplay(comment)}
                    className={style.deleteReplay}
                    style={{ cursor: "pointer" }}
                  >
                    حذف پاسخ
                  </p>
                )}
              </div>
            );
          })}

          <div
            style={
              replaySection.selected ? { display: "flex" } : { display: "none" }
            }
            className={style.replayWrapper}
          >
            <textarea
              placeholder="پاسخ ادمین را وارد کنید"
              name="replay"
              value={replayMessage}
              onChange={(e) => {
                setReplayMessage(e.target.value);
              }}
              className={style.replayInput}
            />
            <div className={style.replayButtons}>
              <button
                onClick={() => {
                  submitReplay();
                }}
                className={style.replayButton}
                disabled={loading}
              >
                {loading ? "در حال ثبت..." : "ثبت پاسخ"}
              </button>
              <button
                onClick={() => {
                  setReplaySection({
                    selected: false,
                    comment: null,
                  });
                  setReplayMessage("");
                }}
                className={style.replayButton}
              >
                بازگشت
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
