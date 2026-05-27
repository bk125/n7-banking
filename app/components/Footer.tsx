const addresses = [
  {
    city: 'London',
    lines: ['Linktia Infosystems Ltd – CB7,', '26 Main Road Sundridge, TN14 6EP,', 'England, United Kingdom.'],
  },
  {
    city: 'Dubai',
    lines: ['Linktia Infosystems Ltd –', 'CB7, Jumeirah Business, Center 5', 'Cluster W, Jumeirah Lakes Towers,', 'Dubai, United Arab Emirates'],
  },
  {
    city: 'London',
    lines: ['Linktia Infosystems Ltd –', 'CB7, Nirmal, Anand Nagar,', 'Suncity Road, Pune,', 'Maharashtra, 411041, India'],
  },
];

const solutions = [
  'Core Banking CB7',
  'Digital Banking N7',
  'Open Banking',
  'Loan Origination System',
  'Loan Management System',
  'Digital Transformation',
];
const n7banking = ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Core Team', 'Brand Center'];
const socials = ['LinkedIn', 'X'];

export default function Footer() {
  return (
    <footer className="bg-[#040810] border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10">

        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_1fr_1fr] gap-10 lg:gap-12 mb-12">

          {/* Logo */}
          <div className="flex items-start">
            <div>
              <div className="text-[5rem] sm:text-[7rem] lg:text-[9rem] font-black leading-none tracking-tight"
                style={{ background: 'linear-gradient(135deg, #1a56db 0%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                N7
              </div>
            </div>
          </div>

          {/* Addresses */}
          {addresses.map((addr) => (
            <div key={addr.city + addr.lines[0]}>
              <p className="text-white font-semibold text-sm mb-3">{addr.city}</p>
              <div className="space-y-0.5">
                {addr.lines.map((line, i) => (
                  <p key={i} className="text-[#4b5a6e] text-[13px] leading-relaxed">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider mb-10" />

        {/* Link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {/* Solutions */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Solutions</p>
            <ul className="space-y-2.5">
              {solutions.map((item) => (
                <li key={item} className="flex items-center justify-between">
                  <a href="#" className="text-[#4b5a6e] text-[13px] hover:text-[#8899aa] transition-colors">{item}</a>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4b5a6e" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </li>
              ))}
            </ul>
          </div>

          {/* N7 Banking */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">N7 Banking</p>
            <ul className="space-y-2.5">
              {n7banking.map((item) => (
                <li key={item} className="flex items-center justify-between">
                  <a href="#" className="text-[#4b5a6e] text-[13px] hover:text-[#8899aa] transition-colors">{item}</a>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4b5a6e" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Socials */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Our Socials</p>
            <ul className="space-y-2.5">
              {socials.map((item) => (
                <li key={item} className="flex items-center justify-between">
                  <a href="#" className="text-[#4b5a6e] text-[13px] hover:text-[#8899aa] transition-colors">{item}</a>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4b5a6e" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-6" />

        {/* Copyright */}
        <p className="text-[#2d3748] text-[12px] text-center leading-relaxed">
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] —{' '}
          [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
        </p>
      </div>
    </footer>
  );
}
