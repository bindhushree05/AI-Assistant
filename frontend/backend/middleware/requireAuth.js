const jwt = require('jsonwebtoken')

function requireAuth(req, res, next) {
  const authorization = req.get('Authorization') || ''
  const [scheme, token] = authorization.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Please log in to use chat.' })
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    return next()
  } catch {
    return res.status(401).json({ message: 'Your session is invalid or has expired. Please log in again.' })
  }
}

module.exports = requireAuth
