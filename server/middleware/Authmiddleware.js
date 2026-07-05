import jwt from 'jsonwebtoken'
import User from '../models/User.js'

/**
 * Reads the JWT from the Authorization header (Bearer <token>)
 * or from an httpOnly cookie named 'token', verifies it, and
 * attaches the user (without password) to req.user.
 */
export const protect = async (req, res, next) => {
  let token

  const authHeader = req.headers.authorization
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1]
  } else if (req.cookies?.token) {
    token = req.cookies.token
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)

    if (!user) {
      return res.status(401).json({ success: false, message: 'Not authorized, user not found' })
    }

    req.user = user
    next()
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Not authorized, invalid or expired token' })
  }
}

/**
 * Restrict a route to admin users only. Use after `protect`.
 * Named `admin` (not `adminOnly`) so it matches the imports used
 * throughout the route files.
 */
export const admin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required' })
  }
  next()
}
