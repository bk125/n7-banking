function AMLDashboard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ fontSize: '10px' }}>
      {/* Header bar */}
      <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-2">
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
      </div>
      <div className="flex">
        {/* Sidebar */}
        <div className="w-8 bg-white border-r border-gray-100 flex flex-col items-center py-3 gap-3">
          {['📋','📄','☰','⊞','⚙️','?'].map((ic, i) => (
            <div key={i} className={`w-5 h-5 rounded flex items-center justify-center text-[8px] ${i===0?'bg-blue-600 text-white':''}`}>{ic}</div>
          ))}
        </div>
        {/* Main content */}
        <div className="flex-1 p-3">
          <p className="font-bold text-gray-800 text-[10px]">AML Dashboard</p>
          <p className="text-gray-400 text-[8px] mb-2">XXXXXXXX</p>
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="border border-red-200 rounded-lg p-2">
              <p className="text-red-500 font-black text-xl leading-none">450</p>
              <p className="text-gray-500 text-[7px] mt-0.5">Total STR (Suspicious Transaction Report)</p>
              <div className="flex justify-end mt-1">
                <div className="w-4 h-4 border border-red-300 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 border border-red-400 rounded-full" />
                </div>
              </div>
            </div>
            <div className="border border-yellow-200 rounded-lg p-2">
              <p className="text-yellow-500 font-black text-xl leading-none">3</p>
              <p className="text-gray-500 text-[7px] mt-0.5">Days Pending for AML Process</p>
              <div className="flex justify-end mt-1">
                <div className="w-4 h-4 border border-yellow-300 rounded flex items-center justify-center text-[6px]">📅</div>
              </div>
            </div>
          </div>
          {/* Charts row */}
          <div className="grid grid-cols-2 gap-2">
            {/* Donut chart */}
            <div className="border border-gray-100 rounded-lg p-2">
              <p className="font-semibold text-gray-700 text-[8px] mb-1.5">Suspicious Transactions as on 10-01-2022</p>
              <div className="relative mx-auto" style={{ width: '64px', height: '64px' }}>
                <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#e5e7eb" strokeWidth="12"/>
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#0ea5e9" strokeWidth="12"
                    strokeDasharray={`${0.39*150.8} ${150.8}`} strokeDashoffset="0"/>
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#f59e0b" strokeWidth="12"
                    strokeDasharray={`${0.28*150.8} ${150.8}`} strokeDashoffset={`${-0.39*150.8}`}/>
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#ef4444" strokeWidth="12"
                    strokeDasharray={`${0.17*150.8} ${150.8}`} strokeDashoffset={`${-0.67*150.8}`}/>
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#1e3a8a" strokeWidth="12"
                    strokeDasharray={`${0.16*150.8} ${150.8}`} strokeDashoffset={`${-0.84*150.8}`}/>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[8px] font-bold text-gray-800 leading-none">450</span>
                  <span className="text-[6px] text-gray-500">STR</span>
                </div>
              </div>
            </div>
            {/* Bar chart */}
            <div className="border border-gray-100 rounded-lg p-2">
              <p className="font-semibold text-gray-700 text-[8px] mb-1.5">STR Summary</p>
              <div className="flex items-end gap-1 h-10">
                {[30,50,35,60,45,70,55].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col gap-0.5 justify-end">
                    <div className="rounded-sm" style={{ height: `${h*0.6}%`, background: i===4?'#1e3a8a':'#0ea5e9' }} />
                    <div className="rounded-sm bg-orange-400" style={{ height: `${h*0.4}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Table */}
          <div className="mt-2 border border-gray-100 rounded-lg overflow-hidden">
            <div className="bg-blue-700 text-white grid text-[6px]" style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr 1fr' }}>
              {['AML Case ID','Branch ID','Identified Date','Date of Trans.','Mode','Amount','Type'].map(h=>(
                <div key={h} className="px-1 py-0.5 truncate">{h}</div>
              ))}
            </div>
            {[
              ['225','Branch 1','02-01-2022','27-12-2021','70','70','70'],
              ['180','Branch 3','02-01-2022','27-12-2021','160','160','160'],
              ['205','Branch 4','02-01-2022','27-12-2021','65','65','65'],
            ].map((row, ri) => (
              <div key={ri} className="grid text-[6px] border-t border-gray-100" style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr 1fr' }}>
                {row.map((cell, ci) => (
                  <div key={ci} className="px-1 py-0.5 text-gray-700 truncate">{cell}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CKYCDashboard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ fontSize: '9px' }}>
      <div className="bg-gray-50 border-b border-gray-200 px-3 py-1.5 flex items-center gap-2">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded px-2 py-0.5 text-[7px] text-gray-400 max-w-[200px]">app.cb7.com/dashboard</div>
      </div>
      <div className="flex">
        <div className="w-8 bg-white border-r border-gray-100 flex flex-col items-center py-2 gap-2.5">
          {['📋','📄','☰','⊞','⚙️','?'].map((ic, i) => (
            <div key={i} className={`w-5 h-5 rounded flex items-center justify-center text-[7px] ${i===0?'bg-blue-600 text-white':''}`}>{ic}</div>
          ))}
        </div>
        <div className="flex-1 p-2.5">
          <p className="font-bold text-gray-800 text-[9px]">CKYC Dashboard</p>
          <p className="text-gray-400 text-[7px] mb-2">XXXXXXXX</p>
          <div className="w-full h-1 bg-gray-100 rounded mb-2"><div className="h-full bg-blue-600 rounded" style={{width:'100%'}}/></div>
          <div className="grid grid-cols-3 gap-1.5 mb-2">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-1.5">
              <p className="text-blue-700 font-black text-lg leading-none">2115</p>
              <p className="text-blue-500 text-[7px]">Total Customer</p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-1.5">
              <p className="text-yellow-600 font-black text-lg leading-none">940</p>
              <p className="text-yellow-500 text-[7px]">In Progress</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-1.5">
              <p className="text-green-600 font-black text-lg leading-none">105</p>
              <p className="text-green-500 text-[7px]">KYC Completed</p>
            </div>
          </div>
          <p className="font-semibold text-gray-700 text-[8px] mb-1">All Branches</p>
          <div className="border border-gray-100 rounded overflow-hidden mb-2">
            <div className="bg-blue-700 text-white grid text-[6px]" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}>
              {['Branch','Total','In Progress','Completed','Yet to be'].map(h => (
                <div key={h} className="px-1 py-0.5 truncate">{h}</div>
              ))}
            </div>
            {[['Branch 1','225','128','78','25'],['Branch 2','200','91','80','11'],['Branch 3','180','40','65','47']].map((r,i)=>(
              <div key={i} className="grid text-[6px] border-t border-gray-100" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}>
                {r.map((c,j)=><div key={j} className="px-1 py-0.5 text-gray-700 truncate">{c}</div>)}
              </div>
            ))}
          </div>
          <p className="font-semibold text-gray-700 text-[8px] mb-1">Periodic Response | All Branches</p>
          <div className="flex items-end gap-1 h-12 bg-gray-50 rounded p-1">
            {[40,65,45,80,55,70,60].map((h,i) => (
              <div key={i} className="flex-1 flex flex-col gap-0.5 justify-end">
                <div className="rounded-sm bg-blue-600" style={{ height: `${h*0.5}%` }} />
                <div className="rounded-sm bg-red-400" style={{ height: `${h*0.25}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)',
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
];

export default function CoreBanking() {
  return (
    <>
      {/* ── SECTION 1: Cloud-based core banking — AML dashboard ── */}
      <section className="bg-dark py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left */}
            <div className="reveal order-2 lg:order-1">
              <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-extrabold text-white leading-[1.1] tracking-tight mb-4">
                A complete cloud-based<br />core banking.
              </h2>
              <p className="text-[#6b7fa0] text-[15px] leading-relaxed mb-8">
                Faster time to market with our cloud-based core banking services
              </p>
              <div className="flex flex-wrap gap-4 mb-4">
                <a href="#" className="btn-primary">REQUEST DEMO</a>
              </div>
              <a href="#" className="learn-more">
                LEARN MORE
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>

            {/* Right — AML Dashboard laptop */}
            <div className="reveal delay-2 order-1 lg:order-2">
              <div className="relative">
                {/* Laptop frame */}
                <div className="bg-[#1a1a2e] rounded-2xl p-2 pb-0 shadow-2xl border border-white/5">
                  <div className="rounded-xl overflow-hidden">
                    <AMLDashboard />
                  </div>
                  {/* Laptop base */}
                  <div className="h-3 bg-[#111120] rounded-b-lg mt-1 mx-[-1px]" />
                </div>
                {/* Glow */}
                <div aria-hidden className="absolute inset-0 -z-10 blur-3xl opacity-30 rounded-full" style={{ background: 'radial-gradient(ellipse at center, #2563eb 0%, transparent 70%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CKYC Dashboard + "Run a more efficient..." ── */}
      <section className="bg-dark py-20 lg:py-24 overflow-hidden border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left — CKYC dashboard */}
            <div className="reveal">
              <div className="relative">
                <div className="bg-[#1a1a2e] rounded-2xl p-2 pb-0 shadow-2xl border border-white/5">
                  <div className="rounded-xl overflow-hidden">
                    <CKYCDashboard />
                  </div>
                  <div className="h-3 bg-[#111120] rounded-b-lg mt-1 mx-[-1px]" />
                </div>
                <div aria-hidden className="absolute inset-0 -z-10 blur-3xl opacity-25 rounded-full" style={{ background: 'radial-gradient(ellipse at center, #2563eb 0%, transparent 70%)' }} />
              </div>
            </div>

            {/* Right — text */}
            <div className="reveal delay-2">
              <h2 className="text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-white leading-[1.15] tracking-tight mb-5">
                Run a more efficient, flexible, and digitally connected corebanking system
              </h2>
              <p className="text-[#6b7fa0] text-sm font-semibold uppercase tracking-wider mb-5">What you will get:</p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5">
                    <div className="check-circle mt-0.5 flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                    </div>
                    <span className="text-[#8899aa] text-[14px] leading-snug">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
