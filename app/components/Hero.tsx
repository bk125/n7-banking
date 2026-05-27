export default function Hero() {
  const trustedBy = ['SHELLS', 'SmartFinder', 'Zoomerr', 'ArtVenue', 'kontrastr', 'WAVESMARATHON'];

  return (
    <section className="relative min-h-screen bg-dark flex flex-col justify-center overflow-hidden pt-20">
      {/* Background radial glow — right side blue */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          right: '-5%',
          top: '5%',
          width: '55%',
          aspectRatio: '1',
          background: 'radial-gradient(ellipse at center, rgba(30,80,180,0.28) 0%, rgba(37,99,235,0.1) 40%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 xl:gap-16 items-center">

          {/* ── LEFT ── */}
          <div className="reveal">
            <h1 className="text-[2.6rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-extrabold text-white leading-[1.08] tracking-[-0.02em] mb-5">
              The new foundation<br />of modern banking
            </h1>
            <p className="text-[#8899aa] text-base lg:text-lg leading-relaxed mb-8 max-w-[420px]">
              We drive innovation and growth, provide seamless customer experience and operational excellence
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="btn-primary">REQUEST DEMO</a>
              <a href="#" className="btn-ghost-white">CONTACT US</a>
            </div>

            {/* Trusted By */}
            <div className="mt-10 pt-9 border-t border-white/[0.07]">
              <p className="text-[#4a5568] text-[11px] font-semibold tracking-[0.1em] uppercase mb-4">Trusted By:</p>
              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                {trustedBy.map((name) => (
                  <span
                    key={name}
                    className="text-[#3a4a5c] text-[13px] font-semibold tracking-wide hover:text-[#607080] transition-colors cursor-default select-none"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT — floating mockup cards ── */}
          <div className="reveal delay-2 hidden md:flex justify-center lg:justify-end items-center">
            <div className="relative w-full max-w-[500px]">
              {/* Background photo card */}
              <div
                className="anim-float relative w-full rounded-2xl overflow-hidden"
                style={{
                  height: '340px',
                  background: 'linear-gradient(135deg,#0f2044 0%,#132d56 40%,#1a3a6e 80%,#0f2044 100%)',
                }}
              >
                {/* Subtle person silhouette */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse 70% 90% at 65% 100%, rgba(100,160,220,0.18) 0%, transparent 70%)',
                  }}
                />
                {/* Simulated photo texture */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: 'linear-gradient(180deg, transparent 40%, rgba(10,30,60,0.8) 100%)',
                  }}
                />
              </div>

              {/* Floating UI card — TOP RIGHT — Dashboard / Balance */}
              <div
                className="absolute -top-4 -right-4 sm:right-0 bg-white rounded-2xl p-4 shadow-2xl"
                style={{ width: '210px', boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden flex-shrink-0">TK</div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-900 leading-none">Toni Kross</p>
                      <p className="text-[9px] text-gray-400 mt-0.5 leading-none">Good Morning</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                  </div>
                </div>
                <p className="text-[9px] text-gray-400 mb-0.5">Total balance</p>
                <p className="text-blue-700 font-extrabold text-[15px] leading-tight">$42,295.00 USD</p>
                <div className="flex gap-4 mt-3">
                  {[
                    { label: 'Fund Transfer', icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="10"/></svg>
                    )},
                    { label: 'Add Money', icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>
                    )},
                    { label: 'More', icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>
                    )},
                  ].map(({ label, icon }) => (
                    <div key={label} className="flex flex-col items-center gap-1">
                      <div className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center">{icon}</div>
                      <span className="text-[7px] text-gray-500 text-center leading-tight whitespace-nowrap">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating UI card — BOTTOM LEFT — Recent Activity */}
              <div
                className="absolute -bottom-8 -left-4 sm:left-0 bg-white rounded-2xl p-4 shadow-2xl"
                style={{ width: '248px', boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}
              >
                <p className="text-[10px] font-bold text-gray-900 mb-2">Recent activity</p>
                <div className="flex gap-1.5 mb-3 overflow-x-auto scrollbar-none">
                  {['This Day','This Week','This Month','6 Month'].map((t, i) => (
                    <span
                      key={t}
                      className={`text-[8px] px-2 py-1 rounded-full font-semibold whitespace-nowrap flex-shrink-0 ${
                        i === 1 ? 'bg-blue-700 text-white' : 'text-gray-500 bg-gray-100'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-purple-400 flex items-center justify-center flex-shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] font-bold text-gray-800 truncate">
                      <span className="font-extrabold">To Jin</span>
                      <span className="text-gray-400 font-normal"> · Work</span>
                    </p>
                    <p className="text-[8px] text-gray-400">12 jun 2022</p>
                  </div>
                  <span className="text-[9px] font-bold text-gray-900 flex-shrink-0">-$59</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
