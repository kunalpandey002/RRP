
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/footer";

import trainImage from "../assets/rpp-shinkansen-train.png";
import skyImage from "../assets/rpp-shinkansen-sky.jpg";
import bridgeImage from "../assets/rpp-shinkansen-bridge.jpg";

import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  const trackRef = useRef(null);
  const cameraRef = useRef(null);
  const skyRef = useRef(null);
  const bridgeRef = useRef(null);
  const trainWrapRef = useRef(null);
  const glowRef = useRef(null);
  const canvasRef = useRef(null);
  const underRef = useRef(null);
  const chaptersRef = useRef([]);
  const cardsRef = useRef([]);
  const progressBarRef = useRef(null);
  const speedRef = useRef(null);
  const hintRef = useRef(null);

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("storage", checkAuth);
    window.addEventListener("auth-change", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  const handleBookJourney = () => {
    const token = localStorage.getItem("token");
    navigate(token ? "/search-train" : "/register");
  };

  const handleLogin = () => navigate("/login");
  const handleRegister = () => navigate("/register");
  const handleSearchTrain = () => navigate("/search-train");
  const handleProfile = () => navigate("/user-dashboard");
  const handleBookings = () => navigate("/my-bookings");
  const handleAI = () => navigate("/ai-chat");

  useEffect(() => {
    const track = trackRef.current;
    const camera = cameraRef.current;
    const sky = skyRef.current;
    const bridge = bridgeRef.current;
    const trainWrap = trainWrapRef.current;
    const glow = glowRef.current;
    const canvas = canvasRef.current;
    const under = underRef.current;

    if (
      !track ||
      !camera ||
      !sky ||
      !bridge ||
      !trainWrap ||
      !glow ||
      !canvas ||
      !under
    ) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const TRAIN_WIDTH = 1173;
    const TRAIN_HEIGHT = 107;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let trainWidth = 0;
    let trainHeight = 0;
    let trainBaseX = 0;
    let trainBaseY = 0;

    let targetProgress = 0;
    let progress = 0;
    let previousProgress = 0;
    let velocity = 0;

    let animationId = 0;
    let lastTime = performance.now();
    let streaks = [];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = () => window.innerWidth <= 768;

    const readScroll = () => {
      const maxScroll = Math.max(
        1,
        track.offsetHeight - window.innerHeight
      );

      const rect = track.getBoundingClientRect();

      const travelled = Math.max(
        0,
        Math.min(maxScroll, -rect.top)
      );

      targetProgress = travelled / maxScroll;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const mobile = isMobile();

      // Original Shinkansen scaling.
      const k = Math.max(
        (width * 1.1) / TRAIN_WIDTH,
        height / 722
      );

      trainWidth = TRAIN_WIDTH * k;
      trainHeight = TRAIN_HEIGHT * k;

      const bottom = 320 * k;

      // Original desktop positioning.
      trainBaseX = width * 0.74 - trainWidth;
      trainBaseY = bottom - trainHeight;

      // Keep the train engine visible on narrow screens.
      if (mobile) {
        trainBaseX = Math.min(
          trainBaseX,
          width * 0.74 - trainWidth
        );
      }

      trainWrap.style.width = `${trainWidth}px`;
      trainWrap.style.height = `${trainHeight}px`;
      trainWrap.style.left = `${trainBaseX}px`;
      trainWrap.style.top = `${trainBaseY}px`;
      trainWrap.style.transform = "translate3d(0, 0, 0)";

      // Sky.
      sky.style.top = "0px";
      sky.style.height = `${322 * k}px`;
      sky.style.backgroundSize = `${2560 * k}px ${322 * k}px`;
      sky.style.backgroundPosition = "0px 0px";

      // Bridge.
      bridge.style.top = `${320 * k}px`;
      bridge.style.height = `${400 * k}px`;
      bridge.style.backgroundSize = `${2560 * k}px ${400 * k}px`;
      bridge.style.backgroundPosition = "0px 0px";

      // Bottom shadow.
      under.style.top = `${Math.max(
        height * 0.7,
        722 * k - height * 0.25
      )}px`;

      under.style.height = `${height}px`;

      // Headlight glow.
      const glowSize = trainWidth * 0.07;

      glow.style.width = `${glowSize}px`;
      glow.style.height = `${glowSize}px`;
      glow.style.left = `${trainBaseX + trainWidth * 0.985}px`;
      glow.style.top = `${bottom - trainHeight * 0.3}px`;

      // Canvas.
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Camera origin.
      camera.style.transformOrigin =
        `${width * 0.74}px ${bottom - trainHeight / 2}px`;

      camera.style.transform = "none";

      readScroll();
    };

    const updateChapters = () => {
      const activeIndex = Math.min(
        4,
        Math.floor(progress * 5)
      );

      chaptersRef.current.forEach((chapter, index) => {
        if (!chapter) return;

        const active = index === activeIndex;

        chapter.classList.toggle(
          "rpp-chapter-active",
          active
        );

        chapter.setAttribute(
          "aria-hidden",
          active ? "false" : "true"
        );
      });

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const active = index === activeIndex;

        card.classList.toggle(
          "rpp-card-active",
          active
        );

        card.setAttribute(
          "aria-hidden",
          active ? "false" : "true"
        );
      });
    };

    const drawStreaks = (dt, speed) => {
      ctx.clearRect(0, 0, width, height);

      if (reducedMotion || speed <= 0.035) {
        return;
      }

      if (
        streaks.length < 28 &&
        Math.random() < speed * dt * 45
      ) {
        streaks.push({
          x: velocity >= 0 ? width + 30 : -30,
          y: height * (0.2 + Math.random() * 0.58),
          length: 60 + Math.random() * 140,
          alpha: 0.08 + Math.random() * 0.14
        });
      }

      const direction = velocity >= 0 ? -1 : 1;

      const movement = Math.min(
        1400,
        Math.abs(velocity) * 6500 + 100
      );

      ctx.lineWidth = 1;

      for (let i = streaks.length - 1; i >= 0; i--) {
        const streak = streaks[i];

        streak.x += direction * movement * dt;

        if (
          streak.x < -250 ||
          streak.x > width + 250
        ) {
          streaks.splice(i, 1);
          continue;
        }

        const gradient = ctx.createLinearGradient(
          streak.x,
          streak.y,
          streak.x + direction * streak.length,
          streak.y
        );

        gradient.addColorStop(
          0,
          `rgba(255,235,190,${streak.alpha})`
        );

        gradient.addColorStop(
          1,
          "rgba(255,235,190,0)"
        );

        ctx.strokeStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(streak.x, streak.y);
        ctx.lineTo(
          streak.x + direction * streak.length,
          streak.y
        );
        ctx.stroke();
      }
    };

    const frame = (now) => {
      const dt = Math.min(
        0.05,
        Math.max(0.001, (now - lastTime) / 1000)
      );

      lastTime = now;

      if (reducedMotion) {
        progress = targetProgress;
      } else {
        progress +=
          (targetProgress - progress) *
          (1 - Math.exp(-dt * 8));

        if (Math.abs(targetProgress - progress) < 0.0005) {
          progress = targetProgress;
        }
      }

      const delta = progress - previousProgress;
      previousProgress = progress;

      velocity +=
        (delta / dt - velocity) *
        (1 - Math.exp(-dt * 7));

      const speed = Math.min(
        1,
        Math.abs(velocity) * 3.5
      );

      const time = now / 1000;

      // Background movement.
      const backgroundTravel = progress * width * 2.1;

      sky.style.backgroundPositionX =
        `${-backgroundTravel * 0.34}px`;

      bridge.style.backgroundPositionX =
        `${-backgroundTravel}px`;

      // Keep original camera and train alignment.
      camera.style.transform = "none";

      // Subtle train movement only.
      const bounce = reducedMotion
        ? 0
        : Math.sin(time * 7) * (0.35 + speed * 0.9);

      trainWrap.style.transform =
        `translate3d(0, ${bounce}px, 0)`;

      // Headlight follows the train.
      glow.style.left =
        `${trainBaseX + trainWidth * 0.985}px`;

      glow.style.top =
        `${trainBaseY + trainHeight * 0.48 + bounce}px`;

      glow.style.opacity = `${0.16 + speed * 0.42}`;

      drawStreaks(dt, speed);
      updateChapters();

      if (progressBarRef.current) {
        progressBarRef.current.style.width =
          `${progress * 100}%`;
      }

      if (speedRef.current) {
        const km = Math.round(
          Math.min(300, Math.abs(velocity) * 1800)
        );

        speedRef.current.textContent = `${km} KM/H`;
      }

      if (hintRef.current) {
        hintRef.current.style.opacity =
          progress < 0.025 ? "0.85" : "0";
      }

      animationId = requestAnimationFrame(frame);
    };

    resize();
    readScroll();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", readScroll, {
      passive: true
    });

    animationId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", readScroll);
      streaks = [];
    };
  }, []);

  return (
    <>
      <Navbar />

      <main className="rpp-home">
        <section
          className="rpp-track"
          id="home"
          ref={trackRef}
        >
          <div className="rpp-stage">
            <div className="rpp-camera" ref={cameraRef}>
              <div
                className="rpp-layer rpp-sky"
                ref={skyRef}
                style={{ backgroundImage: `url(${skyImage})` }}
              />

              <div
                className="rpp-layer rpp-bridge"
                ref={bridgeRef}
                style={{ backgroundImage: `url(${bridgeImage})` }}
              />

              <canvas
                className="rpp-smoke"
                ref={canvasRef}
              />

              <div
                className="rpp-train-wrap"
                ref={trainWrapRef}
              >
                <img
                  src={trainImage}
                  alt="Indian Railways high speed train"
                  className="rpp-train"
                  draggable="false"
                />

                <div className="rpp-beam" />
              </div>

              <div className="rpp-glow" ref={glowRef} />
              <div className="rpp-under" ref={underRef} />
            </div>

            <div className="rpp-vignette" />
            <div className="rpp-grain" />

            {/* CHAPTER 1 */}
            <div
              className="rpp-chapter rpp-chapter-active"
              ref={(el) => {
                chaptersRef.current[0] = el;
              }}
            >
              <small>WELCOME TO INDIAN RAILWAYS</small>

              <h2>
                Connecting India,
                <br />
                <i>one journey at a time.</i>
              </h2>

              <p>
                Discover a simpler way to plan your railway journey
                across India.
              </p>

              <button
                className="rpp-book-btn"
                onClick={handleBookJourney}
              >
                BOOK YOUR JOURNEY <span>↗</span>
              </button>
            </div>

            {/* CHAPTER 2 */}
            <div
              className="rpp-chapter"
              ref={(el) => {
                chaptersRef.current[1] = el;
              }}
            >
              <small>I · CONNECTING INDIA</small>

              <h2>
                One country.
                <br />
                <i>Countless destinations.</i>
              </h2>

              <p>
                Travel across cities, towns and landscapes with
                India's railway network.
              </p>
            </div>

            {/* CHAPTER 3 */}
            <div
              className="rpp-chapter"
              ref={(el) => {
                chaptersRef.current[2] = el;
              }}
            >
              <small>II · YOUR JOURNEY</small>

              <h2>
                Every journey
                <br />
                <i>has a destination.</i>
              </h2>

              <p>
                Find trains, explore routes and plan your next trip
                with ease.
              </p>
            </div>

            {/* CHAPTER 4 */}
            <div
              className="rpp-chapter"
              ref={(el) => {
                chaptersRef.current[3] = el;
              }}
            >
              <small>III · SMART TRAVEL</small>

              <h2>
                Plan better.
                <br />
                <i>Travel smarter.</i>
              </h2>

              <p>
                Manage your reservations and get helpful assistance
                with XERO AI.
              </p>
            </div>

            {/* CHAPTER 5 */}
            <div
              className="rpp-chapter"
              ref={(el) => {
                chaptersRef.current[4] = el;
              }}
            >
              <small>YOUR NEXT JOURNEY STARTS HERE</small>

              <h2>
                Explore more.
                <br />
                <i>Move forward.</i>
              </h2>

              <p>
                Your next destination is just a booking away.
              </p>

              <button
                className="rpp-book-btn"
                onClick={handleBookJourney}
              >
                START YOUR JOURNEY <span>↗</span>
              </button>
            </div>

            {/* FEATURE CARD 1 */}
            <div
              className="rpp-feature-card rpp-card-active"
              ref={(el) => {
                cardsRef.current[0] = el;
              }}
            >
              <div className="rpp-card-number">01 / GET STARTED</div>

              <div className="rpp-card-icon">✦</div>

              {isLoggedIn ? (
                <>
                  <h3>Welcome back.</h3>
                  <p>
                    Your railway journey continues here. Explore
                    trains and manage your travel.
                  </p>
                  <button onClick={handleSearchTrain}>
                    SEARCH TRAINS <span>↗</span>
                  </button>
                </>
              ) : (
                <>
                  <h3>Begin your journey.</h3>
                  <p>
                    Create your account and discover a smarter
                    railway booking experience.
                  </p>
                  <button onClick={handleRegister}>
                    CREATE ACCOUNT <span>↗</span>
                  </button>
                  <button
                    className="rpp-card-secondary"
                    onClick={handleLogin}
                  >
                    ALREADY REGISTERED? LOGIN
                  </button>
                </>
              )}
            </div>

            {/* FEATURE CARD 2 */}
            <div
              className="rpp-feature-card"
              ref={(el) => {
                cardsRef.current[1] = el;
              }}
            >
              <div className="rpp-card-number">02 / EXPLORE INDIA</div>
              <div className="rpp-card-icon">⌁</div>
              <h3>Where will you go?</h3>
              <p>
                Discover routes and connect with destinations
                across the country.
              </p>
              <button onClick={handleSearchTrain}>
                EXPLORE TRAINS <span>↗</span>
              </button>
            </div>

            {/* FEATURE CARD 3 */}
            <div
              className="rpp-feature-card"
              ref={(el) => {
                cardsRef.current[2] = el;
              }}
            >
              <div className="rpp-card-number">03 / YOUR BOOKINGS</div>
              <div className="rpp-card-icon">◎</div>
              <h3>Your next stop.</h3>
              <p>
                Search available trains and plan your next
                destination with ease.
              </p>
              <button onClick={handleSearchTrain}>
                FIND YOUR TRAIN <span>↗</span>
              </button>
            </div>

            {/* FEATURE CARD 4 */}
            <div
              className="rpp-feature-card"
              ref={(el) => {
                cardsRef.current[3] = el;
              }}
            >
              <div className="rpp-card-number">04 / SMART SERVICES</div>
              <div className="rpp-card-icon">✧</div>
              <h3>Your travel companion.</h3>
              <p>
                Get assistance with XERO AI and keep your
                reservations organised.
              </p>

              {isLoggedIn ? (
                <>
                  <button onClick={handleProfile}>
                    MY PROFILE <span>↗</span>
                  </button>
                  <button
                    className="rpp-card-secondary"
                    onClick={handleBookings}
                  >
                    MY BOOKINGS
                  </button>
                </>
              ) : (
                <>
                  <button onClick={handleLogin}>
                    LOGIN TO CONTINUE <span>↗</span>
                  </button>
                  <button
                    className="rpp-card-secondary"
                    onClick={handleRegister}
                  >
                    CREATE ACCOUNT
                  </button>
                </>
              )}

              <button
                className="rpp-card-ai"
                onClick={handleAI}
              >
                EXPLORE XERO AI
              </button>
            </div>

            {/* FEATURE CARD 5 */}
            <div
              className="rpp-feature-card"
              ref={(el) => {
                cardsRef.current[4] = el;
              }}
            >
              <div className="rpp-card-number">05 / THE NEXT JOURNEY</div>
              <div className="rpp-card-icon">✦</div>
              <h3>Ready to move?</h3>
              <p>
                Every great journey begins with a single step.
                Make yours count.
              </p>
              <button onClick={handleBookJourney}>
                START YOUR JOURNEY <span>↗</span>
              </button>
            </div>

            <div className="rpp-scroll-hint" ref={hintRef}>
              SCROLL TO EXPLORE ↓
            </div>

            <div className="rpp-hud">
              <span ref={speedRef}>0 KM/H</span>

              <div className="rpp-progress">
                <b ref={progressBarRef} />
              </div>

              <span>INDIAN RAILWAYS</span>
            </div>
          </div>
        </section>
      </main>

      <div id="contact">
        <Footer />
      </div>
    </>
  );
}

export default Home;
