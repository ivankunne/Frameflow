import type { ComponentProps } from 'react'
import { Link } from '@/i18n/navigation'

export default function TextLink({ className = '', ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`inline-flex items-center min-h-[44px] font-semibold text-fg underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent-hover transition-colors ${className}`}
    />
  )
}
