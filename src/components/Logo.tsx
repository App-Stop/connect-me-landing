import { Link } from 'react-router-dom'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`block shrink-0 ${className}`} aria-label="Connect Me home">
      <img src="/images/logo.png" alt="Connect Me" className="h-full w-auto" />
    </Link>
  )
}
