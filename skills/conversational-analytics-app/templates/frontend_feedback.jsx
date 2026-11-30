// Minimal 5-star + comment feedback control for one agent response.
// See ../references/feedback-capture.md for why messageId isn't used to key
// this (it's unreliable — see ../references/api-quirks-and-events.md) and a
// client-generated turnId is used instead.
import { useState } from "react";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";

export default function Feedback({ sessionId, turnId, question, answer }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  function postFeedback(nextRating, nextComment) {
    // Fire-and-forget: never block or error out the chat UI on this.
    fetch(`${BACKEND_URL}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id: sessionId,
        turn_id: turnId,
        question,
        answer,
        rating: nextRating,
        comment: nextComment || null,
      }),
    }).catch((err) => console.error("feedback submit failed:", err));
  }

  function handleRate(nextRating) {
    if (ratingSubmitted) return;
    setRating(nextRating);
    setRatingSubmitted(true);
    postFeedback(nextRating, comment.trim() || null);
    if (comment.trim()) {
      setCommentSubmitted(true);
    }
  }

  function handleCommentSubmit() {
    if (!ratingSubmitted || commentSubmitted || !comment.trim()) return;
    setCommentSubmitted(true);
    postFeedback(rating, comment.trim());
  }

  if (ratingSubmitted && commentSubmitted) {
    return <div className="feedback submitted">Thanks for the feedback!</div>;
  }

  return (
    <div className="feedback">
      <div className="stars" onMouseLeave={() => setHoverRating(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            disabled={ratingSubmitted}
            aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
            className={n <= (hoverRating || rating) ? "star filled" : "star"}
            onMouseEnter={() => !ratingSubmitted && setHoverRating(n)}
            onClick={() => handleRate(n)}
          >
            ★
          </button>
        ))}
      </div>
      {ratingSubmitted && (
        <div className="feedback-followup">
          <span>Thanks!</span>
          <input
            className="feedback-comment"
            placeholder="Anything to add? (optional)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onBlur={handleCommentSubmit}
          />
          <button type="button" onClick={handleCommentSubmit}>
            Send
          </button>
        </div>
      )}
    </div>
  );
}
