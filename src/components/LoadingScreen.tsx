'use client';

export default function LoadingScreen() {
  return (
    <div id="loading-screen" className="loading-screen" suppressHydrationWarning>
      <div className="loader-container">
        <div className="loader-logo">
          <div className="logo-circle">
            <div className="logo-letter">A</div>
          </div>
        </div>
        <div className="loader-text">
          <span className="loading-word" data-text="Loading">Loading</span>
          <div className="loading-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
        <div className="loader-progress">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <div className="progress-percentage">0%</div>
        </div>
        <div className="loader-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
      </div>
    </div>
  );
}
