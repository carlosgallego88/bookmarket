const categoryRepository = require('../repositories/categoryRepository');

const getAll = (req, res) => {
  try {
    const categories = categoryRepository.getAllCategories();

    res.status(200).json(categories);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Could not retrieve categories'
    });
  }
};

const getById = (req, res) => {
  try {
    const category = categoryRepository.getCategoryById(req.params.id);

    if (!category) {
      return res.status(404).json({
        error: 'Category not found'
      });
    }

    res.status(200).json(category);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Could not retrieve category'
    });
  }
};

module.exports = {
  getAll,
  getById
};