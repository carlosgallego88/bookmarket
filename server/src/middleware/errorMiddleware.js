const notFound = (req, res) => {
  return res.status(404).json({
    error: 'Route not found'
  });
};

const errorHandler = (
  err,
  req,
  res,
  next
) => {
  console.error(err);

  const status =
    err.status || 500;

  const message =
    err.message ||
    'Internal server error';

  return res.status(status).json({
    error: message
  });
};

module.exports = {
  notFound,
  errorHandler
};