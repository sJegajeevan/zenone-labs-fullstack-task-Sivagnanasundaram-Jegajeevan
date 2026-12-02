import { useState } from 'react'
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { apiClient, setAuthToken } from '../api/apiClient'
import { getApiErrorMessage } from '../api/getApiErrorMessage'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordField from '../components/auth/PasswordField'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setApiError('')

    const errors = {}
    if (!email.trim()) {
      errors.email = 'Enter your email address.'
    } else if (!emailPattern.test(email.trim())) {
      errors.email = 'Enter a valid email address.'
    }
    if (!password) {
      errors.password = 'Enter your password.'
    }

    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      const response = await apiClient.post('/auth/login', {
        email: email.trim(),
        password,
      })
      if (typeof response.data?.token !== 'string' || !response.data.token) {
        setApiError('Login succeeded, but the server did not return an access token.')
        return
      }

      setAuthToken(response.data.token)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Unable to sign in. Please try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="auth-heading">
        <p className="auth-kicker">Welcome back</p>
        <h1>Sign in to ZenTask</h1>
        <p>Pick up where you left off and keep your day moving.</p>
      </div>

      {location.state?.notice && (
        <div className="form-notice" role="status">
          <ShieldCheck aria-hidden="true" />
          <span>{location.state.notice}</span>
        </div>
      )}
      {apiError && (
        <div className="form-error" role="alert">
          <ShieldCheck aria-hidden="true" />
          <span>{apiError}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <div className="input-wrap">
            <Mail className="input-icon" aria-hidden="true" />
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setFieldErrors((current) => ({ ...current, email: '' }))
              }}
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              required
            />
          </div>
          {fieldErrors.email && (
            <p className="field-error" id="email-error">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <PasswordField
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setFieldErrors((current) => ({ ...current, password: '' }))
          }}
          error={fieldErrors.password}
        />

        <button className="submit-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
          {!isSubmitting && <ArrowRight aria-hidden="true" />}
        </button>
      </form>

      <p className="auth-switch">
        New to ZenTask?{' '}
        <Link className="text-link" to="/register">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
