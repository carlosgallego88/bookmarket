import { useEffect, useState } from 'react';

import {
  createReview,
  deleteReview,
  getMyReview,
  getProductReviews,
  updateReview
} from '../services/reviewService';

import { useAuth } from '../context/AuthContext';

function Reviews({ productId }) {
  const { user } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] =
    useState(0);
  const [totalReviews, setTotalReviews] =
    useState(0);
  const [myReview, setMyReview] =
    useState(null);
  const [rating, setRating] =
    useState(5);
  const [comment, setComment] =
    useState('');
  const [loading, setLoading] =
    useState(true);
  const [saving, setSaving] =
    useState(false);
  const [error, setError] =
    useState('');
  const [message, setMessage] =
    useState('');

  const refreshReviews = async () => {
    const data =
      await getProductReviews(productId);

    setReviews(data.reviews);
    setAverageRating(
      data.average_rating
    );
    setTotalReviews(
      data.total_reviews
    );
  };

  const refreshMyReview = async () => {
    if (
      !user ||
      user.role !== 'buyer'
    ) {
      setMyReview(null);
      return;
    }

    const data =
      await getMyReview(productId);

    setMyReview(data.review);

    if (data.review) {
      setRating(data.review.rating);
      setComment(
        data.review.comment || ''
      );
    } else {
      setRating(5);
      setComment('');
    }
  };

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const data =
          await getProductReviews(
            productId
          );

        setReviews(data.reviews);

        setAverageRating(
          data.average_rating
        );

        setTotalReviews(
          data.total_reviews
        );
      } catch {
        setError(
          'Could not load reviews.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, [productId]);

  useEffect(() => {
    const loadMyReview = async () => {
      if (
        !user ||
        user.role !== 'buyer'
      ) {
        setMyReview(null);
        return;
      }

      try {
        const data =
          await getMyReview(
            productId
          );

        setMyReview(data.review);

        if (data.review) {
          setRating(
            data.review.rating
          );

          setComment(
            data.review.comment || ''
          );
        } else {
          setRating(5);
          setComment('');
        }
      } catch {
        setMyReview(null);
      }
    };

    loadMyReview();
  }, [productId, user]);

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    setError('');
    setMessage('');
    setSaving(true);

    try {
      const reviewData = {
        rating: Number(rating),
        comment
      };

      if (myReview) {
        await updateReview(
          productId,
          reviewData
        );

        setMessage(
          'Review updated successfully.'
        );
      } else {
        await createReview(
          productId,
          reviewData
        );

        setMessage(
          'Review published successfully.'
        );
      }

      await refreshReviews();
      await refreshMyReview();
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Could not save your review.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed =
      window.confirm(
        'Are you sure you want to delete your review?'
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteReview(productId);

      setMyReview(null);
      setRating(5);
      setComment('');

      setMessage(
        'Review deleted successfully.'
      );

      await refreshReviews();
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Could not delete your review.'
      );
    }
  };

  const renderStars = (value) => {
    const rounded =
      Math.round(value);

    return (
      '★'.repeat(rounded) +
      '☆'.repeat(5 - rounded)
    );
  };

  return (
    <section className="reviews-section">
      <div className="reviews-heading">
        <div>
          <p className="page-subtitle">
            REVIEWS
          </p>

          <h2>
            Customer reviews
          </h2>
        </div>

        <div className="rating-summary">
          <div className="rating-number">
            {Number(
              averageRating
            ).toFixed(1)}
          </div>

          <div>
            <div className="stars">
              {renderStars(
                averageRating
              )}
            </div>

            <p>
              {totalReviews}{' '}
              {totalReviews === 1
                ? 'review'
                : 'reviews'}
            </p>
          </div>
        </div>
      </div>

      {user?.role === 'buyer' && (
        <div className="review-form-card">
          <h3>
            {myReview
              ? 'Edit my review'
              : 'Write a review'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="rating">
                Rating
              </label>

              <select
                id="rating"
                value={rating}
                onChange={(event) =>
                  setRating(
                    event.target.value
                  )
                }
              >
                <option value="5">
                  ★★★★★ - Excellent
                </option>

                <option value="4">
                  ★★★★☆ - Very good
                </option>

                <option value="3">
                  ★★★☆☆ - Good
                </option>

                <option value="2">
                  ★★☆☆☆ - Fair
                </option>

                <option value="1">
                  ★☆☆☆☆ - Poor
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="review-comment">
                Comment
              </label>

              <textarea
                id="review-comment"
                rows="4"
                value={comment}
                onChange={(event) =>
                  setComment(
                    event.target.value
                  )
                }
                placeholder="Share your opinion about this book..."
              />
            </div>

            {error && (
              <p className="error-message">
                {error}
              </p>
            )}

            {message && (
              <p className="success-message">
                {message}
              </p>
            )}

            <div className="review-form-actions">
              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : myReview
                    ? 'Update review'
                    : 'Publish review'}
              </button>

              {myReview && (
                <button
                  type="button"
                  className="danger-button"
                  onClick={handleDelete}
                >
                  Delete review
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {!user && (
        <p className="review-login-message">
          Log in as a buyer to leave
          a review.
        </p>
      )}

      {loading ? (
        <p>Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <div className="no-reviews">
          <p>
            There are no reviews for
            this product yet.
          </p>
        </div>
      ) : (
        <div className="reviews-list">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="review-card"
            >
              <div className="review-card-header">
                <div>
                  <strong>
                    {review.user_name}
                  </strong>

                  <div className="stars">
                    {renderStars(
                      review.rating
                    )}
                  </div>
                </div>

                <span className="review-date">
                  {new Date(
                    review.created_at
                  ).toLocaleDateString()}
                </span>
              </div>

              {review.comment && (
                <p>
                  {review.comment}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;