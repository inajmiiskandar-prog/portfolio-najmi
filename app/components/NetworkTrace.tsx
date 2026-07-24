export default function NetworkTrace() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <line x1="0%" y1="20%" x2="100%" y2="35%" stroke="currentColor" strokeWidth="1" className="text-gold" />
      <line x1="0%" y1="60%" x2="100%" y2="45%" stroke="currentColor" strokeWidth="1" className="text-gold" />
      <line x1="0%" y1="80%" x2="100%" y2="70%" stroke="currentColor" strokeWidth="1" className="text-gold" />
      <circle cx="15%" cy="20%" r="3" fill="currentColor" className="text-gold-soft" />
      <circle cx="70%" cy="35%" r="3" fill="currentColor" className="text-gold-soft" />
      <circle cx="30%" cy="60%" r="3" fill="currentColor" className="text-gold-soft" />
      <circle cx="85%" cy="45%" r="3" fill="currentColor" className="text-gold-soft" />
    </svg>
  );
}