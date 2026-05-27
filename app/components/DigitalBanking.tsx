function PhoneFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`phone-frame ${className}`} style={{ width: '220px', flexShrink: 0 }}>
      <div className="phone-screen">
        {/* Notch */}
        <div className="flex justify-center bg-white pt-2.5 pb-1">
          <div className="w-20 h-5 bg-black rounded-full" />
        </div>
        {children}
      </div>
    </div>
  );
}

function TransactionPhone() {
  return (
    <PhoneFrame>
      <div className="bg-white pb-2" style={{ minHeight: '400px' }}>
        {/* Status bar */}
        <div className="flex justify-between items-center px-5 py-1 text-[10px] font-bold text-black">
          <span>9:41</span>
          <div className="flex gap-1 text-[8px]">▪▪▪ ◀ ▬</div>
        </div>
        {/* Header */}
        <div className="px-4 py-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0">TK</div>
            <div className="flex-1">
              <p className="text-[9px] font-bold text-gray-900">Toni Kross</p>
              <p className="text-[8px] text-gray-400">Good Morning</p>
            </div>
            <div className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </div>
          </div>
          <p className="text-blue-700 font-black text-[17px] mb-3">$42,295.00 USD</p>
          {/* Action buttons */}
          <div className="flex gap-4 mb-3">
            {[{label:'Fund Transfer'},{label:'Add Money'},{label:'More'}].map(({label}) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-400 rounded-sm opacity-50" />
                </div>
                <span className="text-[7px] text-gray-500 text-center leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Recent activity */}
        <div className="px-4">
          <p className="text-[10px] font-black text-gray-900 mb-2">Recent activity</p>
          <div className="flex gap-1.5 mb-3 overflow-hidden">
            {['This Day','This Week','This Month','6 Month'].map((t,i) => (
              <span key={t} className={`text-[7px] px-2 py-1 rounded-full font-semibold whitespace-nowrap ${i===1?'bg-blue-700 text-white':'text-gray-500'}`}>{t}</span>
            ))}
          </div>
          {[
            {out:true, name:'To Jin', cat:'Work', date:'12 jun 2022', amt:'-$59'},
            {out:false, name:'From Google', cat:'Salary', date:'10 jun 2022', amt:'+$859'},
            {out:true, name:'To David', cat:'Work', date:'7 jun 2022', amt:'-$479'},
            {out:false, name:'From Google', cat:'Bonus', date:'10 jun 2022', amt:'+$859'},
          ].map((tx, i) => (
            <div key={i} className="flex items-center gap-2.5 py-2 border-b border-gray-100 last:border-0">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.out ? 'bg-purple-400' : 'bg-blue-700'}`}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  {tx.out ? <path d="M7 17L17 7M17 7H7M17 7v10"/> : <path d="M17 7L7 17M7 17H17M7 17V7"/>}
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-bold text-gray-800 truncate">
                  <span className="font-extrabold">{tx.name}</span>
                  <span className="text-gray-400 font-normal"> · {tx.cat}</span>
                </p>
                <p className="text-[8px] text-gray-400">{tx.date}</p>
              </div>
              <span className="text-[9px] font-bold text-gray-900 flex-shrink-0">{tx.amt}</span>
            </div>
          ))}
        </div>
        {/* Bottom nav */}
        <div className="flex justify-around items-center px-4 pt-2 mt-1 border-t border-gray-100">
          {[{label:'Home',active:false},{label:'Card',active:false},{label:'Transaction',active:false},{label:'Profile',active:true}].map((n) => (
            <div key={n.label} className="flex flex-col items-center gap-0.5">
              <div className={`w-4 h-4 rounded ${n.active ? 'bg-blue-700' : 'bg-gray-300'}`}/>
              <span className={`text-[7px] ${n.active ? 'text-blue-700 font-bold' : 'text-gray-400'}`}>{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

function ProfilePhone() {
  return (
    <PhoneFrame>
      <div className="bg-white pb-3" style={{ minHeight: '400px' }}>
        <div className="px-4 pt-2 pb-3">
          {/* Profile card */}
          <div className="bg-gray-50 rounded-2xl p-4 text-center mb-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-300 to-gray-400 mx-auto mb-2 overflow-hidden flex items-center justify-center text-2xl">👱</div>
            <p className="text-sm font-black text-gray-900">Toni Kross</p>
            <p className="text-[10px] text-gray-400">tonikross@gmai.com</p>
          </div>
          {/* Menu items */}
          {[
            {icon:'👤', label:'Profile setting'},
            {icon:'⚙️', label:'Setting'},
            {icon:'🎧', label:'Support'},
            {icon:'🚪', label:'Sign out'},
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-2xl p-3 flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center text-sm">{item.icon}</div>
                <span className="text-[11px] font-semibold text-gray-800">{item.label}</span>
              </div>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          ))}
        </div>
        <div className="flex justify-around items-center px-4 py-2 border-t border-gray-100">
          {[{label:'Home'},{label:'Card'},{label:'Transaction'},{label:'Profile',active:true}].map((n) => (
            <div key={n.label} className="flex flex-col items-center gap-0.5">
              <div className={`w-4 h-4 rounded ${n.active ? 'bg-blue-700' : 'bg-gray-300'}`}/>
              <span className={`text-[7px] ${n.active ? 'text-blue-700 font-bold' : 'text-gray-400'}`}>{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

function BarChartPhone() {
  return (
    <PhoneFrame>
      <div className="bg-white pb-3" style={{ minHeight: '400px' }}>
        <div className="px-4 pt-3 pb-2">
          <p className="text-[9px] text-gray-400 mb-0.5">March 2022</p>
          <p className="text-blue-700 font-black text-[18px] mb-4">$8,295.00 USD</p>
          {/* Bar chart */}
          <div className="flex items-end gap-2 h-24 mb-3 bg-gray-50 rounded-xl p-2">
            {[
              { h: 35, label: 'Jan' },
              { h: 45, label: 'Feb' },
              { h: 90, label: 'Mar', active: true },
              { h: 40, label: 'Apr' },
              { h: 30, label: 'May' },
              { h: 35, label: 'Jun' },
            ].map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-lg"
                  style={{
                    height: `${b.h}%`,
                    background: b.active ? '#1e3a8a' : '#e2e8f0',
                  }}
                />
                <span className="text-[7px] text-gray-400">{b.label}</span>
              </div>
            ))}
          </div>
          {/* Income/Spend */}
          <div className="flex gap-3">
            <div className="flex-1 bg-gray-50 rounded-xl p-2.5 flex items-center gap-2">
              <div className="w-7 h-7 bg-gray-200 rounded-lg flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"><path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"/></svg>
              </div>
              <div>
                <p className="text-[8px] text-gray-400">Income</p>
                <p className="text-[11px] font-bold text-gray-900">$453.00</p>
              </div>
            </div>
            <div className="flex-1 bg-gray-50 rounded-xl p-2.5 flex items-center gap-2">
              <div className="w-7 h-7 bg-gray-200 rounded-lg flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
              </div>
              <div>
                <p className="text-[8px] text-gray-400">Spend</p>
                <p className="text-[11px] font-bold text-gray-900">$453.00</p>
              </div>
            </div>
          </div>
          {/* Recent activity below chart */}
          <p className="text-[10px] font-black text-gray-900 mt-3 mb-2">Recent activity</p>
          <div className="flex gap-1.5 mb-2">
            {['This Day','This Week','This Month','6 Month'].map((t,i) => (
              <span key={t} className={`text-[7px] px-1.5 py-0.5 rounded-full font-semibold whitespace-nowrap ${i===1?'bg-blue-700 text-white':'text-gray-400'}`}>{t}</span>
            ))}
          </div>
          {[
            {out:true, name:'To Jin', cat:'Work', date:'12 jun 2022', amt:'-$59'},
            {out:false, name:'From Google', cat:'Salary', date:'10 jun 2022', amt:'+$859'},
          ].map((tx, i) => (
            <div key={i} className="flex items-center gap-2 py-2 border-b border-gray-100">
              <div className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.out ? 'bg-purple-400' : 'bg-blue-700'}`}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  {tx.out ? <path d="M7 17L17 7M17 7H7M17 7v10"/> : <path d="M17 7L7 17M7 17H17M7 17V7"/>}
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[8px] font-bold text-gray-800 truncate">{tx.name} <span className="text-gray-400 font-normal">· {tx.cat}</span></p>
                <p className="text-[7px] text-gray-400">{tx.date}</p>
              </div>
              <span className="text-[8px] font-bold text-gray-900">{tx.amt}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-around items-center px-4 py-1 border-t border-gray-100">
          {[{label:'Home'},{label:'Card'},{label:'Transaction'},{label:'Profile'}].map((n) => (
            <div key={n.label} className="flex flex-col items-center gap-0.5">
              <div className="w-4 h-4 rounded bg-gray-300"/>
              <span className="text-[7px] text-gray-400">{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="check-circle mt-0.5 flex-shrink-0">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
      </div>
      <span className="text-gray-700 text-[15px] leading-snug">{text}</span>
    </div>
  );
}

export default function DigitalBanking() {
  return (
    <section className="bg-light-blue py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20 lg:space-y-28">

        {/* ── ROW 1: Header + Transaction phone + compliance features ── */}
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {/* Left — Heading */}
          <div className="reveal">
            <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-4">
              Digital banking<br />out-of-the-box
            </h2>
            <p className="text-gray-500 text-[15px] leading-relaxed mb-6">
              N7 helps your financial institution improve the client experience, automate and optimize procedures
            </p>
            <a href="#" className="btn-ghost-dark">LEARN MORE</a>
          </div>

          {/* Center — Transaction phone */}
          <div className="reveal delay-2 flex justify-center">
            <TransactionPhone />
          </div>

          {/* Right — Fully compliant */}
          <div className="reveal delay-3">
            <p className="text-gray-500 text-[15px] leading-relaxed mb-6">
              The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank&apos;s operational-risk protocols and procedures.
            </p>
            <div className="space-y-3.5">
              <CheckItem text="Pre-integrated Security System" />
              <CheckItem text="Fully Compliant With Regulatory Requirement" />
              <CheckItem text="Digitally Connected Core" />
            </div>
            <p className="text-gray-600 font-semibold text-sm mt-5">Fully compliant with regulatory requirement</p>
          </div>
        </div>

        {/* ── ROW 2: Profile phone + "No traditional branches" ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="reveal flex justify-center lg:justify-start">
            <ProfilePhone />
          </div>
          <div className="reveal delay-2">
            <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-3">No traditional branches</p>
            <p className="text-gray-700 text-[15px] leading-relaxed mb-6">
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.&apos;
            </p>
            <div className="space-y-3.5">
              <CheckItem text="Branchless & Paperless Banking" />
              <CheckItem text="Digital Transformation Capability" />
              <CheckItem text="Optimized, Adoptable and Scalable" />
            </div>
          </div>
        </div>

        {/* ── ROW 3: "No legacy IT" + Bar chart phone ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="reveal order-2 lg:order-1">
            <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-3">No legacy IT systems</p>
            <p className="text-gray-700 text-[15px] leading-relaxed mb-6">
              Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
            </p>
            <div className="space-y-3.5">
              <CheckItem text="Adaptive & Intelligent API monetization" />
              <CheckItem text="Ambient User Experience" />
              <CheckItem text="Cloud-native With lower TCO" />
            </div>
          </div>
          <div className="reveal delay-2 order-1 lg:order-2 flex justify-center lg:justify-end">
            <BarChartPhone />
          </div>
        </div>

      </div>
    </section>
  );
}
