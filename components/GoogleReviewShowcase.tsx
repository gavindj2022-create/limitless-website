import s from "./GoogleReviewShowcase.module.css";

// Illustration only: no real names, no review text. Labeled "Example" on the page.
function GoogleG({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function Star({ i }: { i: number }) {
  return (
    <svg className={s.star} style={{ ["--i" as string]: i }} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.3l-6.1 3.4 1.5-6.7-5.1-4.6 6.8-.7z" />
    </svg>
  );
}

const BARS = [100, 14, 5, 2, 1];

export default function GoogleReviewShowcase() {
  return (
    <figure className={s.wrap} aria-label="Example of a Google review rating with five stars">
      <div className={s.card}>
        <div className={s.head}>
          <GoogleG />
          <span className={s.brand}>Google reviews</span>
        </div>
        <div className={s.score}>
          <strong>5.0</strong>
          <span className={s.stars}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} i={i} />)}</span>
        </div>
        <ul className={s.bars}>
          {BARS.map((w, n) => (
            <li key={n}><span>{5 - n}</span><i><b style={{ width: `${w}%` }} /></i></li>
          ))}
        </ul>
      </div>
      <div className={s.toast}>
        <GoogleG size={22} />
        <span><strong>New review</strong><em>{"★★★★★"}</em></span>
      </div>
      <figcaption className={s.caption}>Example</figcaption>
    </figure>
  );
}
