// src/pages/LandingPage.jsx

import { useState } from "react";
import confetti from "canvas-confetti";
import Navigation from "../components/Navigation";
import introGif from "../assets/intro.gif";
import goodEndingGif from "../assets/goodEnding.gif";
import sad1Gif from "../assets/sad1.gif";
import sad2Gif from "../assets/sad2.gif";
import "../style.css";

const LandingPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [page1NoClicked, setPage1NoClicked] = useState(false);
  const [page4NoCount, setPage4NoCount] = useState(0);
  const [page4NoDisabled, setPage4NoDisabled] = useState(false);
  const [page4NoOffset, setPage4NoOffset] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(false);

  const randomOffset = () => ({
    x: Math.floor(Math.random() * 40) - 20,
    y: Math.floor(Math.random() * 40) - 20,
  });

  // Play sound effect
  const playSound = (type = "click") => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      if (type === "click") {
        oscillator.frequency.value = 400;
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
      } else if (type === "success") {
        oscillator.frequency.value = 800;
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
      }
    } catch {
      // Audio context not available
    }
  };

  // Trigger confetti effect
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 120,
        origin: { x: 0, y: 0.6 },
      });
      confetti({
        particleCount: 50,
        spread: 120,
        origin: { x: 1, y: 0.6 },
      });
    }, 250);
  };

  const handleYes = () => {
    playSound("click");
    setIsAnimating(true);
    setTimeout(() => {
      if (currentPage === 1) {
        setCurrentPage(2);
        setPage1NoClicked(false);
      } else if (currentPage >= 2 && currentPage <= 4) {
        setCurrentPage(5);
        setPage4NoCount(0);
        setPage4NoDisabled(false);
        setPage4NoOffset({ x: 0, y: 0 });
      } else if (currentPage === 5) {
        playSound("success");
        triggerConfetti();
        setTimeout(() => {
          alert("🎉 You said YES! My heart is so happy! 💕");
        }, 500);
      }
      setIsAnimating(false);
    }, 300);
  };

  const handleNo = () => {
    playSound("click");

    if (currentPage === 1) {
      setPage1NoClicked(true);
      return;
    }

    if (currentPage === 2 || currentPage === 3) {
      setCurrentPage(currentPage + 1);
      return;
    }

    if (currentPage === 4) {
      setPage4NoCount((prev) => {
        const next = prev + 1;
        if (next >= 5) {
          setPage4NoOffset(randomOffset());
        }
        if (next >= 6) {
          setPage4NoDisabled(true);
        }
        return next;
      });
      return;
    }
  };

  const renderPage = () => {
    const animationClass = isAnimating ? "page-exit" : "page-enter";
    const page1YesBigger = currentPage === 1 && page1NoClicked;
    const page4YesScale = currentPage === 4 ? 1 + Math.min(page4NoCount * 0.04, 0.32) : 1;
    const yesClass = `yes-btn ${page1YesBigger ? "yes-bigger" : ""}`;
    const yesStyle = page1YesBigger
      ? { transform: "scale(1.08)" }
      : currentPage === 4 && page4NoCount > 0
      ? { transform: `scale(${page4YesScale})` }
      : undefined;
    const noButtonStyle = currentPage === 4 ? { transform: `translate(${page4NoOffset.x}px, ${page4NoOffset.y}px)`, position: "relative" } : undefined;
    const noButtonDisabled = currentPage === 4 && page4NoDisabled;
    const illustration = currentPage === 2 ? (
      <div className="page-illustration">
        <img src={introGif} alt="Intro" />
      </div>
    ) : currentPage === 3 ? (
      <div className="page-illustration">
        <img src={sad1Gif} alt="Sad 1" />
      </div>
    ) : currentPage === 4 ? (
      <div className="page-illustration">
        <img src={sad2Gif} alt="Sad 2" />
      </div>
    ) : null;

    switch (currentPage) {
      case 1:
        return (
          <div className={`landing-page ${animationClass}`}>
            <div className="floating-hearts"></div>

            <div className="content-box">
              <h2 className="small-title">Hey Shinchan ❤️</h2>

              <h1 className="main-title">
                You make my world
                <br />
                better just by being in it.
              </h1>

              <p className="subtitle">
                I have something really important
                <br />
                to ask you...
              </p>

              <div className="button-group">
                <button className={yesClass} style={yesStyle} onClick={handleYes}>
                  <span className="yes-icon">❤️</span> Yes
                </button>
                <button className="no-btn" onClick={handleNo} disabled={noButtonDisabled}>
                  No
                </button>
              </div>

              {page1YesBigger && <p className="hint-text">Yes button vi a ik mauka te do. 🥹</p>}

              <p className="footer-text">
                Dekh lo yaar gareeb da bhala ho jaavega 😁
              </p>
            </div>

            <div className="image-box">
              <div className="heart-frame">
                <img
                  src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2"
                  alt="Couple"
                />
              </div>
            </div>
          </div>
        );

      case 2:
      case 3:
      case 4:
        return (
          <div className={`page-card ${animationClass}`}>
            <div className="card">
              {illustration}
              <h1>
                {currentPage === 2 && "Thank You for being honest! 🥹"}
                {currentPage === 3 && "Please....?"}
                {currentPage === 4 && "I'm not giving up!"}
              </h1>
              <p>
                {currentPage === 2 && "I know this might be surprising, but I really need to ask you this question. Please think about it again 🥺"}
                {currentPage === 3 && "I promise I'll make you the happiest person alive 🥺"}
                {currentPage === 4 && "I understand if you have doubts, but ik chance te mai vi deserve krna aa. 🥺"}
              </p>
              <p>
                {currentPage === 2 && "I just need one chance to show you how amazing we can be together. Please say YES! 🥹"}
                {currentPage === 3 && "I can be irritable sometimes, but I will always love you and do my best to make you happy. Please maan jao 🥺👉👈"}
                {currentPage === 4 && "I know saying YES might feel scary, but I promise to be your Jagjeet to the Teg. Maan jao na hun 🥺👉👈"}
              </p>
              <div className="button-group">
                <button className={yesClass} style={yesStyle} onClick={handleYes}>
                  Yes
                </button>
                <button className="no-btn" style={noButtonStyle} onClick={handleNo} disabled={noButtonDisabled}>
                  No
                </button>
              </div>
              {currentPage === 4 && page4NoCount > 0 && <p className="hint-text">No more No's now — please tap YES 💘<br></br>Nai te mai ro daanga 🥹</p>}
            </div>
          </div>
        );

      case 5:
        return (
          <div className={`page-card ${animationClass}`}>
            <div className="card final-card">
              <div className="page-illustration">
                <img src={goodEndingGif} alt="Happy ending" />
              </div>
              <h1>Finally! 💕</h1>
              <p>Babaji bas hun Amritsar di booking kr lo 😁</p>
              <p>Hun bas ik last vaari Yes bol do 😇</p>
              <p>Man di gal (Babaji Manado bas) 🥺🤞</p>
              <button className="final-yes-btn" onClick={handleYes}>
                Yes! 💕
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Navigation />
      <div id="home" className="page-shell">
        

        {renderPage()}
      </div>

      {currentPage === 1 && (
        <>
          <section id="memories" className="page-section">
            <div className="section-card">
              <h1>Our Memories</h1>
              <p>Under Construction — coming soon with the sweetest moments.</p>
            </div>
          </section>

          <section id="why" className="page-section alternate">
            <div className="section-card">
              <h1>Why You?</h1>
              <p>Under Construction — this page will tell you why you mean everything.</p>
            </div>
          </section>

          <section id="question" className="page-section">
            <div className="section-card">
              <h1>A Special Question</h1>
              <p>Under Construction — this space is reserved for the most important question.</p>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default LandingPage;