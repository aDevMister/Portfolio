import React from 'react';

const books = [
  {
    title: 'The Practical AI Office',
    subtitle: 'Use AI to work smarter, faster and with less busywork',
    description:
      'A practical, no-code guide to turning AI into an everyday office system — for clearer emails, sharper reports, better meetings and work that moves without the overwhelm.',
    points: ['Ready-to-use prompts and workflows', 'Templates, checklists and office systems', 'Built for professionals, teams and founders'],
    price: '₦9,999',
    priceAlt: '$19',
    cover: '/books/practical-ai-office/cover-front.png',
    coverAlt: 'Front cover of The Practical AI Office by AbdulQudus Kolapo Ajape',
    href: 'https://selar.com/3g620092r6',
    accent: '#c8f169',
  },
  {
    title: 'Getting Hired Beyond Borders',
    subtitle: 'Position yourself for remote and global opportunities',
    description:
      'A practical guide to getting noticed, getting interviews and getting hired beyond your local market — with a clear system for your CV, LinkedIn, applications and interviews.',
    points: ['CV and LinkedIn positioning that travels', 'A focused remote and global job-search system', 'Interview preparation and offer confidence'],
    price: '₦14,999',
    priceAlt: '$24',
    cover: '/books/getting-hired-beyond-borders/cover-front.png',
    coverAlt: 'Front cover of Getting Hired Beyond Borders by AbdulQudus Kolapo Ajape',
    href: 'https://selar.com/21y70m0850',
    accent: '#8fd8ff',
  },
];

const css = `
.books-section{position:relative;padding:clamp(72px,10vw,128px) clamp(20px,6vw,88px);overflow:hidden;background:radial-gradient(720px 420px at 12% 0%,rgba(200,241,105,.12),transparent 62%),radial-gradient(720px 460px at 92% 18%,rgba(143,216,255,.11),transparent 62%),#07090c;color:#f4f6f8;font-family:inherit}
.books-inner{max-width:1180px;margin:0 auto}
.books-eyebrow{display:inline-flex;align-items:center;gap:10px;margin:0 0 18px;color:#c8f169;font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
.books-eyebrow:before{content:'';width:34px;height:1px;background:#c8f169}
.books-head{display:flex;align-items:flex-end;justify-content:space-between;gap:28px;margin-bottom:clamp(34px,5vw,56px)}
.books-title{margin:0;font-size:clamp(42px,6.5vw,76px);line-height:.98;letter-spacing:-.045em;font-weight:850}
.books-title span{color:#c8f169}
.books-intro{max-width:470px;margin:0;color:rgba(244,246,248,.68);font-size:clamp(16px,1.6vw,19px);line-height:1.65}
.books-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,3vw,34px)}
.book-card{--accent:#c8f169;display:grid;grid-template-columns:minmax(168px,42%) 1fr;gap:clamp(22px,3vw,34px);padding:clamp(22px,3vw,34px);border:1px solid rgba(255,255,255,.1);border-radius:28px;background:linear-gradient(155deg,rgba(255,255,255,.075),rgba(255,255,255,.025));box-shadow:0 28px 80px rgba(0,0,0,.38);transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease}
.book-card:hover{transform:translateY(-6px);border-color:color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 38px 95px rgba(0,0,0,.5)}
.book-cover{align-self:start;position:relative}
.book-cover:before{content:'';position:absolute;inset:8% -6% -4% 8%;border-radius:18px;background:var(--accent);opacity:.18;filter:blur(26px)}
.book-cover img{position:relative;display:block;width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:14px;box-shadow:0 24px 48px rgba(0,0,0,.52);transform:perspective(900px) rotateY(-5deg);transition:transform .4s ease}
.book-card:hover .book-cover img{transform:perspective(900px) rotateY(0) translateY(-3px)}
.book-kicker{margin:2px 0 12px;color:var(--accent);font-size:11px;font-weight:850;letter-spacing:.2em;text-transform:uppercase}
.book-name{margin:0 0 10px;font-size:clamp(27px,3vw,38px);line-height:1.05;letter-spacing:-.035em}
.book-subtitle{margin:0 0 16px;color:rgba(244,246,248,.88);font-size:16px;font-weight:650;line-height:1.45}
.book-desc{margin:0 0 18px;color:rgba(244,246,248,.62);font-size:15px;line-height:1.65}
.book-points{display:grid;gap:9px;margin:0 0 24px;padding:0;list-style:none;color:rgba(244,246,248,.78);font-size:14px;line-height:1.45}
.book-points li{display:flex;gap:10px}
.book-points li:before{content:'✓';color:var(--accent);font-weight:900}
.book-meta{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 12px;margin-bottom:18px}
.book-price{font-size:30px;font-weight:900;letter-spacing:-.03em}
.book-price-alt{color:rgba(244,246,248,.58);font-size:16px;font-weight:700}
.book-format{width:100%;color:rgba(244,246,248,.48);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.book-buy{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;border-radius:999px;background:var(--accent);color:#0a0d08;font-size:15px;font-weight:900;text-decoration:none;transition:transform .25s ease,filter .25s ease}
.book-buy:hover{transform:translateY(-2px);filter:brightness(1.06)}
.book-buy:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(max-width:980px){.books-grid{grid-template-columns:1fr}.books-head{align-items:flex-start;flex-direction:column}}
@media(max-width:620px){.book-card{grid-template-columns:1fr}.book-cover{max-width:250px}.book-buy{width:100%}}
@media(prefers-reduced-motion:reduce){.book-card,.book-cover img,.book-buy{transition:none}.book-card:hover,.book-card:hover .book-cover img,.book-buy:hover{transform:none}}
`;

function Books() {
  return (
    <section className="books-section" id="books" aria-labelledby="books-heading">
      <style>{css}</style>
      <div className="books-inner">
        <p className="books-eyebrow">Books by AbdulQudus</p>
        <div className="books-head">
          <h2 className="books-title" id="books-heading">
            Read. Apply. <span>Level up.</span>
          </h2>
          <p className="books-intro">
            Two practical books drawn from real work — one to help you use AI with confidence, and one to help you compete for opportunities beyond borders.
          </p>
        </div>
        <div className="books-grid">
          {books.map((book) => (
            <article className="book-card" key={book.title} style={{ '--accent': book.accent }}>
              <div className="book-cover">
                <img src={book.cover} alt={book.coverAlt} loading="lazy" />
              </div>
              <div>
                <p className="book-kicker">Digital book</p>
                <h3 className="book-name">{book.title}</h3>
                <p className="book-subtitle">{book.subtitle}</p>
                <p className="book-desc">{book.description}</p>
                <ul className="book-points">
                  {book.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="book-meta">
                  <span className="book-price">{book.price}</span>
                  <span className="book-price-alt">/ {book.priceAlt}</span>
                  <span className="book-format">Instant access via Selar</span>
                </div>
                <a className="book-buy" href={book.href} target="_blank" rel="noopener noreferrer" aria-label={`Buy ${book.title} on Selar`}>
                  Buy on Selar <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Books;
