const productRepository =
  require('../repositories/productRepository');

const getAll = (req, res) => {
  try {
    const {
      search = '',
      category = '',
      sort = 'newest'
    } = req.query;

    const page =
      Math.max(
        Number.parseInt(
          req.query.page,
          10
        ) || 1,
        1
      );

    const limit =
      Math.min(
        Math.max(
          Number.parseInt(
            req.query.limit,
            10
          ) || 6,
          1
        ),
        20
      );

    const allowedSorts = [
      'newest',
      'oldest',
      'price_asc',
      'price_desc'
    ];

    const safeSort =
      allowedSorts.includes(sort)
        ? sort
        : 'newest';

    const result =
      productRepository.getAllProducts({
        search,
        category,
        sort: safeSort,
        page,
        limit
      });

    const totalPages =
      Math.ceil(
        result.total / limit
      );

    return res.status(200).json({
      products: result.products,

      pagination: {
        page,
        limit,
        total: result.total,
        totalPages
      }
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve products'
    });
  }
};

const getById = (req, res) => {
  try {
    const product =
      productRepository.getProductById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    return res.status(200).json(
      product
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve product'
    });
  }
};

const getMine = (req, res) => {
  try {
    const products =
      productRepository.getProductsBySeller(
        req.user.id
      );

    return res.status(200).json(
      products
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve seller products'
    });
  }
};

const create = (req, res) => {
  try {
    const {
      category_id,
      name,
      description = '',
      price,
      stock,
      image = ''
    } = req.body;

    if (
      !category_id ||
      !name ||
      price === undefined ||
      stock === undefined
    ) {
      return res.status(400).json({
        error:
          'Category, name, price and stock are required'
      });
    }

    const numericPrice =
      Number(price);

    const numericStock =
      Number(stock);

    if (
      !Number.isFinite(
        numericPrice
      ) ||
      numericPrice < 0
    ) {
      return res.status(400).json({
        error:
          'Price must be a non-negative number'
      });
    }

    if (
      !Number.isInteger(
        numericStock
      ) ||
      numericStock < 0
    ) {
      return res.status(400).json({
        error:
          'Stock must be a non-negative integer'
      });
    }

    const product =
      productRepository.createProduct(
        req.user.id,
        Number(category_id),
        name.trim(),
        description.trim(),
        numericPrice,
        numericStock,
        image.trim()
      );

    return res.status(201).json(
      product
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not create product'
    });
  }
};

const update = (req, res) => {
  try {
    const product =
      productRepository.getProductById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    if (
      product.seller_id !==
      req.user.id
    ) {
      return res.status(403).json({
        error:
          'You can only edit your own products'
      });
    }

    const {
      category_id,
      name,
      description = '',
      price,
      stock,
      image = ''
    } = req.body;

    if (
      !category_id ||
      !name ||
      price === undefined ||
      stock === undefined
    ) {
      return res.status(400).json({
        error:
          'Category, name, price and stock are required'
      });
    }

    const numericPrice =
      Number(price);

    const numericStock =
      Number(stock);

    if (
      !Number.isFinite(
        numericPrice
      ) ||
      numericPrice < 0
    ) {
      return res.status(400).json({
        error:
          'Price must be a non-negative number'
      });
    }

    if (
      !Number.isInteger(
        numericStock
      ) ||
      numericStock < 0
    ) {
      return res.status(400).json({
        error:
          'Stock must be a non-negative integer'
      });
    }

    const updatedProduct =
      productRepository.updateProduct(
        req.params.id,
        Number(category_id),
        name.trim(),
        description.trim(),
        numericPrice,
        numericStock,
        image.trim()
      );

    return res.status(200).json(
      updatedProduct
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not update product'
    });
  }
};

const remove = (req, res) => {
  try {
    const product =
      productRepository.getProductById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        error: 'Product not found'
      });
    }

    if (
      product.seller_id !==
      req.user.id
    ) {
      return res.status(403).json({
        error:
          'You can only delete your own products'
      });
    }

    productRepository.deleteProduct(
      req.params.id
    );

    return res.status(200).json({
      message:
        'Product deleted successfully'
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not delete product'
    });
  }
};

module.exports = {
  getAll,
  getById,
  getMine,
  create,
  update,
  remove
};