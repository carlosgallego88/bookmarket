const reviewRepository =
  require('../repositories/reviewRepository');

const productRepository =
  require('../repositories/productRepository');

const getByProduct = (req, res) => {
  try {
    const productId =
      Number(req.params.productId);

    const product =
      productRepository.getProductById(
        productId
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    const reviews =
      reviewRepository.getReviewsByProduct(
        productId
      );

    const summary =
      reviewRepository.getReviewSummary(
        productId
      );

    return res.status(200).json({
      reviews,
      average_rating:
        summary.average_rating || 0,
      total_reviews:
        summary.total_reviews || 0
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve reviews'
    });
  }
};

const getMine = (req, res) => {
  try {
    const productId =
      Number(req.params.productId);

    const review =
      reviewRepository.getUserReview(
        req.user.id,
        productId
      );

    return res.status(200).json({
      review: review || null
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve your review'
    });
  }
};

const create = (req, res) => {
  try {
    const productId =
      Number(req.params.productId);

    const {
      rating,
      comment = ''
    } = req.body;

    const numericRating =
      Number(rating);

    const product =
      productRepository.getProductById(
        productId
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    if (
      !Number.isInteger(
        numericRating
      ) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        error:
          'Rating must be an integer between 1 and 5'
      });
    }

    const existingReview =
      reviewRepository.getUserReview(
        req.user.id,
        productId
      );

    if (existingReview) {
      return res.status(409).json({
        error:
          'You have already reviewed this product'
      });
    }

    const review =
      reviewRepository.createReview(
        req.user.id,
        productId,
        numericRating,
        comment.trim()
      );

    return res.status(201).json(
      review
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not create review'
    });
  }
};

const update = (req, res) => {
  try {
    const productId =
      Number(req.params.productId);

    const {
      rating,
      comment = ''
    } = req.body;

    const numericRating =
      Number(rating);

    if (
      !Number.isInteger(
        numericRating
      ) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        error:
          'Rating must be an integer between 1 and 5'
      });
    }

    const review =
      reviewRepository.getUserReview(
        req.user.id,
        productId
      );

    if (!review) {
      return res.status(404).json({
        error:
          'Review not found'
      });
    }

    const updatedReview =
      reviewRepository.updateReview(
        review.id,
        numericRating,
        comment.trim()
      );

    return res.status(200).json(
      updatedReview
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not update review'
    });
  }
};

const remove = (req, res) => {
  try {
    const productId =
      Number(req.params.productId);

    const review =
      reviewRepository.getUserReview(
        req.user.id,
        productId
      );

    if (!review) {
      return res.status(404).json({
        error:
          'Review not found'
      });
    }

    reviewRepository.deleteReview(
      review.id
    );

    return res.status(200).json({
      message:
        'Review deleted successfully'
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not delete review'
    });
  }
};

module.exports = {
  getByProduct,
  getMine,
  create,
  update,
  remove
};