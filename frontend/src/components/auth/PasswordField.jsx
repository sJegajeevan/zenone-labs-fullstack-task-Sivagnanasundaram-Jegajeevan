import { Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useState } from 'react'

export default function PasswordField({
  id = 'password',
  label = 'Password',
  value,
  onChange,
  error,
  autoComplete = 'current-password',
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="grid gap-2">
      <label className="text-[13px] font-semibold text-[#26314d]" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <LockKeyhole
          className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-[#8791a8]"
          aria-hidden="true"
        />
        <input
          className="h-12 w-full box-border rounded-[10px] border border-[#dfe3ec] bg-white py-0 pl-[43px] pr-[45px] text-sm text-[#18223c] outline-none transition placeholder:text-[#a2aabd] focus:border-[#6a67df] focus:ring-[3px] focus:ring-[#6462db]/[0.12] aria-invalid:border-[#cc4656]"
          id={id}
          name="password"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder="Enter your password"
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          required
        />
        <button
          className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md bg-transparent p-0 text-[#7a849a] hover:bg-[#f3f3fb] hover:text-[#4e4cb4] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#5b59d1]/30 [&_svg]:size-[18px]"
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
        </button>
      </div>
      {error && (
        <p className="m-0 text-xs text-[#b22f40]" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}
