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
      if (
        typeof response.data?.token !== 'string' ||
        !response.data.token ||
        !['Admin', 'User'].includes(response.data?.user?.role)
      ) {
        setApiError('Login succeeded, but the server did not return valid account details.')
        return
      }

      setAuthToken(response.data.token, response.data.user.role)
      navigate(response.data.user.role === 'Admin' ? '/admin' : '/dashboard', {
        replace: true,
      })
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Unable to sign in. Please try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="mb-7">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-[1.15px] text-[#5d5bd6]">
          Welcome back
        </p>
        <h1 className="m-0 text-[clamp(30px,3vw,36px)] font-bold leading-[1.2] tracking-[-1.2px] text-[#17213d]">
          Sign in to ZenTask
        </h1>
        <p className="mb-0 mt-2.5 text-sm leading-[1.65] text-[#68728b]">
          Pick up where you left off and keep your day moving.
        </p>
      </div>

      {location.state?.notice && (
        <div
          className="mb-[18px] flex items-start gap-[9px] rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-[13px] py-3 text-[13px] leading-[1.45] text-[#17613e] [&_svg]:size-[17px] [&_svg]:shrink-0"
          role="status"
        >
          <ShieldCheck aria-hidden="true" />
          <span>{location.state.notice}</span>
        </div>
      )}
      {apiError && (
        <div
          className="mb-[18px] flex items-start gap-[9px] rounded-[10px] border border-[#f1c0c5] bg-[#fff5f5] px-[13px] py-3 text-[13px] leading-[1.45] text-[#9e2736] [&_svg]:size-[17px] [&_svg]:shrink-0"
          role="alert"
        >
          <ShieldCheck aria-hidden="true" />
          <span>{apiError}</span>
        </div>
      )}

      <form className="grid gap-[19px]" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-2">
          <label className="text-[13px] font-semibold text-[#26314d]" htmlFor="email">
            Email address
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-[#8791a8]"
              aria-hidden="true"
            />
            <input
              className="h-12 w-full box-border rounded-[10px] border border-[#dfe3ec] bg-white py-0 pl-[43px] pr-[45px] text-sm text-[#18223c] outline-none transition placeholder:text-[#a2aabd] focus:border-[#6a67df] focus:ring-[3px] focus:ring-[#6462db]/[0.12] aria-invalid:border-[#cc4656]"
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
            <p className="m-0 text-xs text-[#b22f40]" id="email-error">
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

        <button
          className="mt-0.5 flex min-h-[49px] items-center justify-center gap-[9px] rounded-[10px] bg-[linear-gradient(100deg,#3569d4,#6653c9)] px-[18px] text-sm font-semibold text-white shadow-[0_8px_18px_rgba(75,85,191,0.2)] transition hover:brightness-105 hover:shadow-[0_10px_22px_rgba(75,85,191,0.27)] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#5b59d1]/30 [&_svg]:size-[17px]"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Signing in…' : 'Sign in'}
          {!isSubmitting && <ArrowRight aria-hidden="true" />}
        </button>
      </form>

      <p className="mb-0 mt-[25px] text-center text-[13px] text-[#68728b]">
        New to ZenTask?{' '}
        <Link
          className="font-bold text-[#514fc0] hover:text-[#3634a0] hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#5b59d1]/30"
          to="/register"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
