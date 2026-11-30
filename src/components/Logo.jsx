import "./logo.css";

// Mark: a doorway-shaped badge. Two pillars form the "H" of Hearth & Hall;
// the flame between them is the hearth (and the H's crossbar).
export function LogoMark({ size = 36 }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Hearth &amp; Hall logo">
      <path d="M3 48V21C3 10.5 12.5 2 24 2s21 8.5 21 19v27z" fill="#123c37" />
      <path d="M7.5 48V22c0-8.3 7-14.5 16.5-14.5S40.5 13.7 40.5 22v26" fill="none" stroke="#c58b2a" strokeOpacity=".55" strokeWidth="1.3" />
      <rect x="13.5" y="19" width="6.5" height="23" rx="1.6" fill="#f3f5f2" />
      <rect x="28" y="19" width="6.5" height="23" rx="1.6" fill="#f3f5f2" />
      <path className="flame" d="M24 23c2.3 3.6 3 6 3 9.4a3 3 0 0 1-6 0c0-2.1 1-3.4 1.8-4.5.2 1 .7 1.6 1.2 1.6.1-2 0-4.4 0-6.5z" fill="#c58b2a" />
    </svg>
  );
}

export default function Logo({ size = 36, text = true, tagline = true, onDark = true, className = "" }) {
  return (
    <span className={`logo ${onDark ? "on-dark" : ""} ${className}`}>
      <LogoMark size={size} />
      {text && (
        <span className="logo-words">
          <span className="logo-text"><b>Hearth</b><i>&amp;</i>Hall</span>
          {tagline && <small>Real Estate</small>}
        </span>
      )}
    </span>
  );
}
