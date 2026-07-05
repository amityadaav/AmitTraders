import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa'
import './Auth.css'

const Auth = () => {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const isLogin = mode === 'login'

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const err = {}
    if (!isLogin && !form.name.trim()) err.name = 'Required'
    if (!form.email.trim()) err.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email'
    if (!form.password) err.password = 'Required'
    else if (form.password.length < 6) err.password = 'Min 6 characters'
    if (!isLogin && form.password !== form.confirmPassword) {
      err.confirmPassword = 'Passwords do not match'
    }
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      navigate('/')
    }, 1000)
  }

  const switchMode = (newMode) => {
    setMode(newMode)
    setErrors({})
    setForm({ name: '', email: '', password: '', confirmPassword: '' })
  }

  return (
    <main className="auth-page">
      {/* ── Hero ── */}
      <section className="auth-hero">
        <div className="container auth-hero-inner">
          <span className="auth-eyebrow">{isLogin ? 'WELCOME BACK' : 'JOIN US'}</span>
          <h1>{isLogin ? 'Log In to Your Account' : 'Create Your Account'}</h1>
          <p>
            {isLogin
              ? 'Pick up right where you left off — your cart, orders, and saved items are waiting.'
              : 'Sign up to track orders, save favorites, and check out faster next time.'}
          </p>
        </div>
      </section>

      <section className="container auth-section">
        <button className="auth-back" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div className="auth-card">
          {/* Tabs */}
          <div className="auth-tabs">
            <button type="button" className={isLogin ? 'active' : ''} onClick={() => switchMode('login')}>
              Log In
            </button>
            <button type="button" className={!isLogin ? 'active' : ''} onClick={() => switchMode('signup')}>
              Sign Up
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="auth-field">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
                {errors.name && <span className="auth-error">{errors.name}</span>}
              </div>
            )}

            <div className="auth-field">
              <label>Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
              {errors.email && <span className="auth-error">{errors.email}</span>}
            </div>

            <div className="auth-field">
              <label>Password</label>
              <div className="auth-password-wrap">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <span className="auth-error">{errors.password}</span>}
            </div>

            {!isLogin && (
              <div className="auth-field">
                <label>Confirm Password</label>
                <input
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
              </div>
            )}

            {isLogin && (
              <div className="auth-forgot">
                <button type="button" onClick={() => alert('Password reset flow coming soon')}>
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? 'Please wait…' : isLogin ? 'Log In' : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => switchMode(isLogin ? 'signup' : 'login')}>
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Auth