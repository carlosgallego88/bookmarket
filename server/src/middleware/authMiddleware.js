const jwt =
  require('jsonwebtoken');

const authenticate = (
  req,
  res,
  next
) => {
  const authorization =
    req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      error:
        'Authentication required'
    });
  }

  const parts =
    authorization.split(' ');

  if (
    parts.length !== 2 ||
    parts[0] !== 'Bearer' ||
    !parts[1]
  ) {
    return res.status(401).json({
      error:
        'Invalid authorization format'
    });
  }

  const token =
    parts[1];

  try {
    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );

    if (
      !decoded.id ||
      !decoded.role
    ) {
      return res.status(401).json({
        error:
          'Invalid authentication token'
      });
    }

    req.user =
      decoded;

    next();
  } catch {
    return res.status(401).json({
      error:
        'Invalid or expired token'
    });
  }
};

module.exports = {
  authenticate
};