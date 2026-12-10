const userRepository = require('../repositories/userRepository');

const getProfile = (req, res) => {
  try {
    const user = userRepository.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Could not retrieve user profile'
    });
  }
};

const updateProfile = (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        error: 'Name and email are required'
      });
    }

    const existingUser = userRepository.findByEmail(email);

    if (
      existingUser &&
      existingUser.id !== req.user.id
    ) {
      return res.status(409).json({
        error: 'Email is already in use'
      });
    }

    const updatedUser = userRepository.updateUser(
      req.user.id,
      name,
      email
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Could not update user profile'
    });
  }
};

module.exports = {
  getProfile,
  updateProfile
};