export default function PaperlessCTA() {
  return (
    <section className="bg-dark py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #060c1a 0%, #091528 50%, #060c1a 100%)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Large watermark text */}
          <div aria-hidden className="absolute inset-0 flex items-center justify-end overflow-hidden select-none pointer-events-none">
            <div className="flex items-center">
              <span className="text-[10rem] sm:text-[14rem] lg:text-[18rem] font-black text-white/[0.03] leading-none tracking-tight">CB7</span>
              <span className="text-[10rem] sm:text-[14rem] lg:text-[18rem] font-black text-white/[0.03] leading-none tracking-tight ml-8">N7</span>
            </div>
          </div>

          <div className="relative z-10 px-8 sm:px-10 lg:px-14 py-12 lg:py-16 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
            {/* Text */}
            <div className="flex-1">
              <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-extrabold text-white leading-[1.1] tracking-tight mb-4">
                Take the full advantage of<br />going paper-less now.
              </h2>
              <p className="text-[#5a6a80] text-[15px] leading-relaxed max-w-xl">
                CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
              </p>
            </div>
            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <a href="#" className="btn-ghost-white">CONTACT US</a>
              <a href="#" className="btn-primary">REQUEST DEMO</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
