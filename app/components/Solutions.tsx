// SVG icons from design
function SwirlIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <path d="M20 4C11.2 4 4 11.2 4 20s7.2 16 16 16 16-7.2 16-16" stroke="#4b78cc" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M28 12C24 8 18 7 13 9.5" stroke="#4b78cc" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M32 20c0-3-1-5.8-2.8-8" stroke="#4b78cc" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}
function CrossIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <path d="M8 8L32 32M32 8L8 32" stroke="#4b78cc" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="8" cy="8" r="2" fill="#4b78cc"/>
      <circle cx="32" cy="8" r="2" fill="#4b78cc"/>
      <circle cx="8" cy="32" r="2" fill="#4b78cc"/>
      <circle cx="32" cy="32" r="2" fill="#4b78cc"/>
    </svg>
  );
}

const solutions = [
  {
    Icon: SwirlIcon,
    title: 'Core Banking CB7',
    description: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    Icon: CrossIcon,
    title: 'Digital Banking N7',
    description: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
];

export default function Solutions() {
  return (
    <section className="bg-dark py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* LEFT */}
          <div className="reveal">
            <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-extrabold text-white leading-[1.1] tracking-tight mb-8">
              All of our solutions are<br />tailor-made to your needs
            </h2>
            <a href="#" className="btn-ghost-white">REQUEST DEMO</a>
          </div>

          {/* RIGHT — two solution cards stacked */}
          <div className="space-y-10">
            {solutions.map(({ Icon, title, description }, i) => (
              <div key={title} className={`reveal ${i === 1 ? 'delay-2' : 'delay-1'}`}>
                <div className="mb-3">
                  <Icon />
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
                <p className="text-[#6b7fa0] text-[15px] leading-relaxed mb-4">{description}</p>
                <a href="#" className="learn-more">
                  LEARN MORE
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
