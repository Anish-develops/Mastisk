const jwt = require('jsonwebtoken');

// Protect routes
const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ status: 'error', message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.userId };
    next();
  } catch (err) {
    return res.status(401).json({ status: 'error', message: 'Not authorized, token failed' });
  }
};

// Authorize specific roles
const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !req.user.role) return res.status(403).json({ status: 'error', message: 'Forbidden' });
  if (!roles.includes(req.user.role)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
  next();
};

module.exports = { protect, authorize };
