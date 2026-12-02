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
      <div className="mb-7">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-[1.15px] text-[#5d5bd6]">
          Get started
        </p>
        <h1 className="m-0 text-[clamp(30px,3vw,36px)] font-bold leading-[1.2] tracking-[-1.2px] text-[#17213d]">
          Create your account
        </h1>
        <p className="mb-0 mt-2.5 text-sm leading-[1.65] text-[#68728b]">
          A few details and you’re ready to bring your work into focus.
        </p>
      </div>

      {apiError && (
        <div
          className="mb-[18px] flex items-start gap-[9px] rounded-[10px] border border-[#f1c0c5] bg-[#fff5f5] px-[13px] py-3 text-[13px] leading-[1.45] text-[#9e2736]"
          role="alert"
        >
          <span>{apiError}</span>
        </div>
      )}

      <form className="grid gap-[19px]" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-2">
          <label className="text-[13px] font-semibold text-[#26314d]" htmlFor="fullName">
            Full name
          </label>
          <div className="relative">
            <UserRound
              className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-[#8791a8]"
              aria-hidden="true"
            />
            <input
              className="h-12 w-full box-border rounded-[10px] border border-[#dfe3ec] bg-white py-0 pl-[43px] pr-[45px] text-sm text-[#18223c] outline-none transition placeholder:text-[#a2aabd] focus:border-[#6a67df] focus:ring-[3px] focus:ring-[#6462db]/[0.12] aria-invalid:border-[#cc4656]"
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
            <p className="m-0 text-xs text-[#b22f40]" id="fullName-error">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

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

        <button
          className="mt-0.5 flex min-h-[49px] items-center justify-center gap-[9px] rounded-[10px] bg-[linear-gradient(100deg,#3569d4,#6653c9)] px-[18px] text-sm font-semibold text-white shadow-[0_8px_18px_rgba(75,85,191,0.2)] transition hover:brightness-105 hover:shadow-[0_10px_22px_rgba(75,85,191,0.27)] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#5b59d1]/30 [&_svg]:size-[17px]"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
          {!isSubmitting && <ArrowRight aria-hidden="true" />}
        </button>
      </form>

      <p className="mb-0 mt-[25px] text-center text-[13px] text-[#68728b]">
        Already have an account?{' '}
        <Link
          className="font-bold text-[#514fc0] hover:text-[#3634a0] hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#5b59d1]/30"
          to="/login"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
