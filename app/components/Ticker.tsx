export default function Ticker() {
  const items = [
    { text: 'N7', blue: true },
    { text: 'Say', blue: false },
    { text: '👋', blue: false, emoji: true },
    { text: 'to the new way of banking', blue: false },
    { text: 'CB7', blue: true },
    { text: 'Say', blue: false },
    { text: '👋', blue: false, emoji: true },
    { text: 'to the new way of banking', blue: false },
  ];

  const Star = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#374151" className="flex-shrink-0">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
    </svg>
  );

  const renderItems = [...items, ...items];

  return (
    <div className="bg-white border-y border-gray-200 py-4 overflow-hidden" aria-hidden>
      <div className="marquee-track">
        {renderItems.map((item, i) => (
          <span key={i} className="flex items-center gap-5 mx-5 flex-shrink-0">
            <Star />
            <span
              className={`font-black text-lg leading-none ${
                item.blue ? 'text-blue-600' : item.emoji ? '' : 'text-gray-900'
              }`}
              style={item.emoji ? { fontSize: '1.25rem' } : {}}
            >
              {item.text}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
