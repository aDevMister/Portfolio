import React from 'react';
import { ArrowUpRight } from '../../components/Icons';

const books = [
  {
    title: 'The Practical AI Office',
    hook: '“Suddenly it is not AI’s reputation on the line. It is yours.”',
    subtitle: 'AI drafts. Humans decide. Evidence ships.',
    description:
      'It happens in a second: a polished email with the wrong date, a report with a confident number nobody checked. This verification-first playbook helps you use AI daily — without letting it damage your credibility. ChatGPT prompts for business, AI tools for small business and verified AI workflows.',
    points: ['217 pages · 12 chapters', 'PDF + EPUB', 'Verification-first office workflows', 'Templates & source logs'],
    price: '₦9,999',
    priceAlt: '$19',
    cover: '/books/practical-ai-office/cover-front.png',
    coverAlt: 'Front cover of The Practical AI Office by AbdulQudus Kolapo Ajape',
    href: 'https://selar.com/3g620092r6',
    paystackHref: 'https://paystack.com/buy/practical-ai-office-vkfpgz',
    accent: '#c8f169',
  },
  {
    title: 'Getting Hired Beyond Borders',
    hook: '“You have applied and applied. What if the problem was never you?”',
    subtitle: 'Stop knocking on locked doors. Find the open ones.',
    description:
      'Talent alone does not open doors — access does. This honest, practical guide shows you where global employers are genuinely open to hiring you, and how to walk through with confidence. Remote jobs, international remote jobs and how to get a remote job from Nigeria or Africa.',
    points: ['296 pages · 24 chapters', 'PDF + EPUB', 'Editable DOCX / XLSX toolkit', 'Country-by-country hiring map'],
    price: '₦14,999',
    priceAlt: '$24',
    cover: '/books/getting-hired-beyond-borders/cover-front.png',
    coverAlt: 'Front cover of Getting Hired Beyond Borders by AbdulQudus Kolapo Ajape',
    href: 'https://selar.com/21y70m0850',
    paystackHref: 'https://paystack.com/buy/getting-hired-beyond-borders-kzrxao',
    accent: '#8fd8ff',
  },
  {
    title: 'The WhatsApp Business Sales Kit',
    hook: '“How much?” Then silence.',
    subtitle: 'Turn chats into orders, without spamming anyone.',
    description:
      'You sent the price. They read it. Nothing. This complete, policy-safe system gives online vendors WhatsApp Business sales scripts, customer follow-up messages and a way to sell on WhatsApp with confidence.',
    points: ['195 pages · 15 chapters', '110 sales scripts', '10 spreadsheet trackers', '14-exercise workbook'],
    price: '₦9,999',
    priceAlt: '$19',
    cover: '/books/whatsapp-business-sales-kit/cover-front.png',
    coverAlt: 'Front cover of The WhatsApp Business Sales Kit by AbdulQudus Kolapo Ajape',
    href: 'https://selar.com/6182e131ed',
    paystackHref: 'https://paystack.com/buy/whatsapp-business-sales-kit-khlssy',
    accent: '#25d366',
  },
];

const css = `
.books-section{order:7;position:relative;padding:clamp(72px,10vw,120px) clamp(18px,5vw,64px);overflow:hidden;border-radius:32px;background:radial-gradient(720px 420px at 12% 0%,rgba(200,241,105,.12),transparent 62%),radial-gradient(720px 460px at 92% 18%,rgba(143,216,255,.11),transparent 62%),#07090c;color:#f4f6f8}
.books-inner{max-width:1120px;margin:0 auto}
.books-eyebrow{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 18px;color:#c8f169;font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;text-align:center}
.books-eyebrow:before,.books-eyebrow:after{content:'';width:34px;height:1px;background:#c8f169;opacity:.7}
.books-head{max-width:760px;margin:0 auto clamp(36px,5vw,56px);text-align:center}
.books-title{margin:0 0 18px;font-size:clamp(42px,6.5vw,74px);line-height:.98;letter-spacing:-.045em;font-weight:850}
.books-title span{color:#c8f169}
.books-intro{margin:0 auto;color:rgba(244,246,248,.68);font-size:clamp(16px,1.6vw,19px);line-height:1.65}
.books-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,34px);align-items:stretch}
.book-card{--accent:#c8f169;display:flex;flex-direction:column;align-items:center;text-align:center;padding:clamp(26px,3.4vw,42px) clamp(22px,3vw,38px);border:1px solid rgba(255,255,255,.1);border-radius:30px;background:linear-gradient(165deg,rgba(255,255,255,.08),rgba(255,255,255,.025));box-shadow:0 28px 80px rgba(0,0,0,.38);transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease}
.book-card:hover{transform:translateY(-6px);border-color:color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 38px 95px rgba(0,0,0,.5)}
.book-cover{position:relative;display:flex;justify-content:center;align-items:center;width:100%;margin:0 auto 30px;padding:26px 12px 8px}
.book-cover:before{content:'';position:absolute;left:50%;top:52%;width:min(300px,78%);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:var(--accent);opacity:.16;filter:blur(42px)}
.book-cover img{position:relative;display:block;width:min(238px,68vw);height:auto;max-width:100%;margin:0 auto;object-fit:contain;object-position:center;border-radius:12px;box-shadow:0 26px 52px rgba(0,0,0,.55);transition:transform .4s ease}
.book-card:hover .book-cover img{transform:translateY(-4px) scale(1.015)}
.book-kicker{margin:0 0 12px;color:var(--accent);font-size:11px;font-weight:850;letter-spacing:.2em;text-transform:uppercase}
.book-name{margin:0 0 14px;font-size:clamp(28px,3vw,39px);line-height:1.05;letter-spacing:-.035em}
.book-hook{max-width:430px;margin:0 auto 14px;color:#fff;font-size:clamp(17px,1.8vw,20px);font-weight:700;font-style:italic;line-height:1.45}
.book-subtitle{margin:0 0 16px;color:var(--accent);font-size:15px;font-weight:800;letter-spacing:.01em;line-height:1.45}
.book-desc{max-width:470px;margin:0 auto 22px;color:rgba(244,246,248,.66);font-size:15px;line-height:1.68}
.book-points{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin:0 0 28px;padding:0;list-style:none}
.book-points li{padding:8px 13px;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.045);color:rgba(244,246,248,.82);font-size:13px;font-weight:650;line-height:1.3}
.book-foot{margin-top:auto;width:100%}
.book-meta{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:8px 12px;margin-bottom:18px}
.book-price{font-size:32px;font-weight:900;letter-spacing:-.03em}
.book-price-alt{color:rgba(244,246,248,.58);font-size:16px;font-weight:700}
.book-format{width:100%;color:rgba(244,246,248,.48);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.book-buy{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:min(340px,100%);min-height:54px;padding:0 24px;border-radius:999px;background:var(--accent);color:#0a0d08;font-size:15px;font-weight:900;text-decoration:none;transition:transform .25s ease,filter .25s ease}
.book-buy .aq-icon{width:19px;height:19px;flex:none;transition:transform .25s ease}
.book-buy:hover{transform:translateY(-2px);filter:brightness(1.06)}
.book-buy:hover .aq-icon{transform:translate(2px,-2px)}
.book-buy:focus-visible,.book-buy-secondary:focus-visible{outline:3px solid #fff;outline-offset:3px}
.book-buy-secondary{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:min(340px,100%);min-height:48px;margin-top:12px;padding:0 22px;border:1px solid color-mix(in srgb,var(--accent) 65%,transparent);border-radius:999px;background:transparent;color:#f4f6f8;font-size:14px;font-weight:800;text-decoration:none;transition:transform .25s ease,background .25s ease,border-color .25s ease}
.book-buy-secondary .aq-icon{width:17px;height:17px;flex:none;transition:transform .25s ease}
.book-buy-secondary:hover{transform:translateY(-2px);background:color-mix(in srgb,var(--accent) 14%,transparent);border-color:var(--accent)}
.book-buy-secondary:hover .aq-icon{transform:translate(2px,-2px)}
@media(max-width:1080px){.books-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.books-grid{grid-template-columns:1fr}.book-card{max-width:620px;width:100%;margin:0 auto}}
@media(max-width:520px){.books-section{border-radius:24px;padding-left:14px;padding-right:14px}.book-cover{padding-top:16px}.book-cover img{width:min(220px,72vw)}.book-buy,.book-buy-secondary{width:100%}}
@media(prefers-reduced-motion:reduce){.book-card,.book-cover img,.book-buy,.book-buy .aq-icon,.book-buy-secondary,.book-buy-secondary .aq-icon{transition:none}.book-card:hover,.book-card:hover .book-cover img,.book-buy:hover,.book-buy:hover .aq-icon,.book-buy-secondary:hover,.book-buy-secondary:hover .aq-icon{transform:none}}
`;

function Books() {
  return (
    <section className="books-section" id="books" aria-labelledby="books-heading">
      <style>{css}</style>
      <div className="books-inner">
        <p className="books-eyebrow">Ladder and Lantern Press</p>
        <div className="books-head">
          <h2 className="books-title" id="books-heading">
            Read. Apply. <span>Level up.</span>
          </h2>
          <p className="books-intro">
            Three practical books from Ladder and Lantern Press — protect your credibility while using AI, find the doors that are actually open, and turn WhatsApp chats into orders.
          </p>
        </div>
        <div className="books-grid">
          {books.map((book) => (
            <article className="book-card" key={book.title} style={{ '--accent': book.accent }}>
              <div className="book-cover">
                <img src={book.cover} alt={book.coverAlt} loading="lazy" />
              </div>
              <p className="book-kicker">Digital book</p>
              <h3 className="book-name">{book.title}</h3>
              <p className="book-hook">{book.hook}</p>
              <p className="book-subtitle">{book.subtitle}</p>
              <p className="book-desc">{book.description}</p>
              <ul className="book-points">
                {book.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="book-foot">
                <div className="book-meta">
                  <span className="book-price">{book.price}</span>
                  <span className="book-price-alt">/ {book.priceAlt}</span>
                  <span className="book-format">Instant access via Selar</span>
                </div>
                <a className="book-buy" href={book.href} target="_blank" rel="noopener noreferrer" aria-label={`Buy ${book.title} on Selar`}>
                  Buy on Selar <ArrowUpRight />
                </a>
                <a className="book-buy-secondary" href={book.paystackHref} target="_blank" rel="noopener noreferrer" aria-label={`Buy ${book.title} on Paystack`}>
                  Also buy on Paystack <ArrowUpRight />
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
