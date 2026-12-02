import { useState } from 'react'
import { ArrowRight, Mail, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { apiClient } from '../api/apiClient'
import { getApiErrorMessage } from '../api/getApiErrorMessage'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordField from '../components/auth/PasswordField'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function RegisterPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setApiError('')

    const errors = {}
    if (!fullName.trim()) {
      errors.fullName = 'Enter your full name.'
    }
    if (!email.trim()) {
      errors.email = 'Enter your email address.'
    } else if (!emailPattern.test(email.trim())) {
      errors.email = 'Enter a valid email address.'
    }
    if (!password) {
      errors.password = 'Create a password.'
    }

    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      await apiClient.post('/auth/register', {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      })
      navigate('/login', {
        replace: true,
        state: { notice: 'Your account is ready. Sign in to continue.' },
      })
    } catch (error) {
      setApiError(
        getApiErrorMessage(error, 'Unable to create your account. Please try again.'),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="auth-heading">
        <p className="auth-kicker">Get started</p>
        <h1>Create your account</h1>
        <p>A few details and you’re ready to bring your work into focus.</p>
      </div>

      {apiError && (
        <div className="form-error" role="alert">
          <span>{apiError}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="fullName">Full name</label>
          <div className="input-wrap">
            <UserRound className="input-icon" aria-hidden="true" />
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value)
                setFieldErrors((current) => ({ ...current, fullName: '' }))
              }}
              placeholder="Your name"
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
              required
            />
          </div>
          {fieldErrors.fullName && (
            <p className="field-error" id="fullName-error">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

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
          id="register-password"
          label="Password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setFieldErrors((current) => ({ ...current, password: '' }))
          }}
          error={fieldErrors.password}
        />

        <button className="submit-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
          {!isSubmitting && <ArrowRight aria-hidden="true" />}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account?{' '}
        <Link className="text-link" to="/login">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
