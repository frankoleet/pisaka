type HeroArtProps = {
  videoSrc?: string;
};

export default function HeroArt({ videoSrc }: HeroArtProps) {
  if (videoSrc) {
    return (
      <div className="hero-art hero-art-video">
        <div className="hero-art-aura" aria-hidden="true" />
        <video
          className="hero-video"
          src={videoSrc}
          aria-label="Видео о создании рукописной работы"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
        />
      </div>
    );
  }

  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art-aura" />
      <div className="hero-art-floor" />

      <div className="hero-art-sheet hero-art-sheet-third" />
      <div className="hero-art-sheet hero-art-sheet-second" />
      <div className="hero-art-sheet hero-art-sheet-main">
        <div className="hero-art-sheet-head">
          <span>PISAKA / РУКОПИСНО</span>
          <span>01 — А4</span>
        </div>
        <div className="hero-art-sheet-title">Финансовая<br />грамотность</div>
        <div className="hero-art-sheet-divider" />
        <div className="hero-art-sheet-label">Введение</div>
        <div className="hero-art-sheet-lines">
          <span>Финансовая грамотность помогает</span>
          <span>принимать обдуманные решения</span>
          <span>и планировать свои расходы.</span>
          <span className="hero-art-writing">Всё начинается с первого листа.</span>
        </div>
        <div className="hero-art-sheet-footer"><span>АККУРАТНО НАПИСАНО</span><span>✳</span></div>
      </div>

      <svg className="hero-art-pen" viewBox="0 0 62 270" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="penBody" x1="5" y1="0" x2="58" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0C2849" />
            <stop offset=".24" stopColor="#E1F0FF" />
            <stop offset=".49" stopColor="#70B8F2" />
            <stop offset=".72" stopColor="#245D99" />
            <stop offset="1" stopColor="#0A1B32" />
          </linearGradient>
          <linearGradient id="penNib" x1="14" y1="219" x2="47" y2="270" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F7FBFF" />
            <stop offset="1" stopColor="#4A7EAF" />
          </linearGradient>
        </defs>
        <path d="M19 13C19 6 25 2 31 2s12 4 12 11v18H19V13Z" fill="#E9F5FF" />
        <path d="M16 28h30v183H16V28Z" fill="url(#penBody)" stroke="#E7F4FF" strokeOpacity=".55" />
        <path d="M12 44h38v10H12z" fill="#DFEFFF" />
        <path d="M19 207h24v15H19z" fill="#1A568F" />
        <path d="M19 222h24l-12 46-12-46Z" fill="url(#penNib)" />
        <path d="M31 247v21" stroke="#1D3858" strokeWidth="2" />
        <path d="M21 59v129" stroke="#EFF8FF" strokeOpacity=".76" strokeWidth="2" />
      </svg>
      <div className="hero-art-token">А4</div>
      <div className="hero-art-caption"><span className="hero-art-caption-dot" />Каждая строка — с вниманием</div>
    </div>
  );
}
