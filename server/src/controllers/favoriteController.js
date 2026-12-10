const favoriteRepository =
  require('../repositories/favoriteRepository');

const productRepository =
  require('../repositories/productRepository');

const getMine = (req, res) => {
  try {
    const favorites =
      favoriteRepository.getFavoritesByUser(
        req.user.id
      );

    return res.status(200).json(
      favorites
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve favorites'
    });
  }
};

const check = (req, res) => {
  try {
    const product =
      productRepository.getProductById(
        req.params.productId
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    const favorite =
      favoriteRepository.isFavorite(
        req.user.id,
        req.params.productId
      );

    return res.status(200).json({
      favorite
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not check favorite'
    });
  }
};

const add = (req, res) => {
  try {
    const product =
      productRepository.getProductById(
        req.params.productId
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    const alreadyFavorite =
      favoriteRepository.isFavorite(
        req.user.id,
        req.params.productId
      );

    if (alreadyFavorite) {
      return res.status(409).json({
        error:
          'Product is already in favorites'
      });
    }

    favoriteRepository.addFavorite(
      req.user.id,
      req.params.productId
    );

    return res.status(201).json({
      message:
        'Product added to favorites'
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not add favorite'
    });
  }
};

const remove = (req, res) => {
  try {
    const result =
      favoriteRepository.removeFavorite(
        req.user.id,
        req.params.productId
      );

    if (
      result.changes === 0
    ) {
      return res.status(404).json({
        error:
          'Favorite not found'
      });
    }

    return res.status(200).json({
      message:
        'Product removed from favorites'
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not remove favorite'
    });
  }
};

module.exports = {
  getMine,
  check,
  add,
  remove
};