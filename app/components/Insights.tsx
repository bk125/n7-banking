'use client';

const articles = [
  {
    tag: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    tag: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    tag: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
];

// N7 brand mark icon (the cross/x pattern from design)
function BrandMark({ size = 28, opacity = 1 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" style={{ opacity }}>
      <path d="M4 4l32 32M36 4L4 36" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="4" cy="4" r="3" fill="#2563eb"/>
      <circle cx="36" cy="4" r="3" fill="#2563eb"/>
      <circle cx="4" cy="36" r="3" fill="#2563eb"/>
      <circle cx="36" cy="36" r="3" fill="#2563eb"/>
    </svg>
  );
}

function ArticleCard({ tag, title, author, date }: typeof articles[0]) {
  return (
    <div className="card-hover bg-[#0d1a30] border border-white/8 rounded-2xl overflow-hidden cursor-pointer group">
      {/* Image area — brand pattern */}
      <div className="bg-[#0f2240] p-5" style={{ height: '140px' }}>
        <div className="grid grid-cols-2 gap-2 h-full items-center">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center justify-center">
              <BrandMark size={40} />
            </div>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="p-5">
        <p className="text-[10px] font-bold text-blue-400 tracking-widest uppercase mb-2">{tag}</p>
        <h3 className="text-white font-bold text-[15px] leading-snug mb-4 group-hover:text-blue-300 transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-white/80" />
          </div>
          <span className="text-gray-400 text-[11px]">{author}</span>
          <span className="text-gray-600 text-[11px] ml-1">{date}</span>
        </div>
        <a href="#" className="btn-ghost-white w-full justify-center text-[10px] py-2.5">
          READ MORE
        </a>
      </div>
    </div>
  );
}

export default function Insights() {
  return (
    <section className="bg-dark py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 items-start">

          {/* Left */}
          <div className="reveal">
            <h2 className="text-[2rem] sm:text-[2.4rem] font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
            <a href="#" className="btn-ghost-white">INSIGHTS</a>
          </div>

          {/* Right — article cards (2 shown + partial) */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5 reveal delay-2">
            {articles.slice(0, 2).map((a, i) => (
              <ArticleCard key={i} {...a} />
            ))}
          </div>
        </div>

        {/* READ ALL INSIGHTS link */}
        <div className="flex justify-end mt-6 reveal">
          <a href="#" className="learn-more-white">
            READ ALL INSIGHTS
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
