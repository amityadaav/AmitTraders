import jwt from 'jsonwebtoken'

/**
 * Signs a JWT containing the user's id.
 * Exported as default so it matches `import generateToken from '.../Generatetoken.js'`
 * used across the controllers.
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

export default generateToken
