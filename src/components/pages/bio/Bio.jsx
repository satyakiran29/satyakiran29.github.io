import React from "react";
import { Helmet } from "react-helmet-async";
import "../bio/bio.css"; // Import the CSS file
import { useTheme } from "../../../context/ThemeContext";
import {
  FaSteam,
  FaInstagram,
  FaTelegram,
  FaDiscord,
  FaLinkedin,
  FaGooglePlay,
  FaGlobe,
  FaBookOpen,
  FaEnvelope,
  FaChevronDown,
  FaFileAlt,
  FaEye,
  FaDownload,
  FaBriefcase,
  FaSun,
  FaMoon,
  FaQrcode,
  FaTimes,
  FaCopy,
  FaCheck,
  FaGamepad
} from "react-icons/fa";
import bioQrSvg from "./bio-qr.svg";

const CodingBackground = () => {
  const particles = [
    { text: "const", top: "12%", left: "10%", delay: "0s", duration: "14s" },
    { text: "{ }", top: "25%", left: "80%", delay: "2.5s", duration: "16s" },
    { text: "import React", top: "18%", left: "60%", delay: "4s", duration: "20s" },
    { text: "<div />", top: "45%", left: "6%", delay: "1.2s", duration: "15s" },
    { text: "=>", top: "58%", left: "85%", delay: "5.5s", duration: "12s" },
    { text: "console.log", top: "72%", left: "14%", delay: "3s", duration: "18s" },
    { text: "[ ]", top: "82%", left: "88%", delay: "4.5s", duration: "14s" },
    { text: "function()", top: "35%", left: "88%", delay: "6.5s", duration: "19s" },
    { text: "===", top: "50%", left: "22%", delay: "0.5s", duration: "13s" },
    { text: "export default", top: "88%", left: "38%", delay: "7.5s", duration: "22s" },
    { text: "npm start", top: "8%", left: "35%", delay: "3.2s", duration: "17s" },
    { text: "&&", top: "68%", left: "64%", delay: "2.2s", duration: "14s" },
    { text: "true", top: "30%", left: "8%", delay: "4.8s", duration: "16s" },
    { text: "false", top: "78%", left: "72%", delay: "1.5s", duration: "15s" }
  ];

  return (
    <div className="b_code-bg">
      {particles.map((p, index) => (
        <span
          key={index}
          className="b_code-particle"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration
          }}
        >
          {p.text}
        </span>
      ))}
    </div>
  );
};

const ProfileCard = () => {
  const { theme, toggleTheme } = useTheme();
  const [showSteamCard, setShowSteamCard] = React.useState(false);
  const [qrOpen, setQrOpen] = React.useState(false);
  const [copiedBioLink, setCopiedBioLink] = React.useState(false);

  React.useEffect(() => {
    if (!qrOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setQrOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [qrOpen]);
  const [steamStatus, setSteamStatus] = React.useState({
    state: "loading",
    message: "Loading...",
    steamID: "",
    avatarMedium: "",
    memberSince: "",
    hoursPlayed2Wk: "0.0",
    location: "",
    gameName: "",
    gameIcon: "",
    gameLogo: ""
  });

  React.useEffect(() => {
    const fetchSteamStatus = async () => {
      const urls = [
        "https://corsproxy.io/?https://steamcommunity.com/id/skdev29/?xml=1&t=" + Date.now(),
        "https://api.allorigins.win/get?url=" + encodeURIComponent("https://steamcommunity.com/id/skdev29/?xml=1&t=" + Date.now())
      ];

      for (const url of urls) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;

          let xmlText = "";
          if (url.includes("allorigins")) {
            const data = await res.json();
            xmlText = data.contents;
          } else {
            xmlText = await res.text();
          }

          if (!xmlText) continue;

          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(xmlText, "text/xml");

          // Check for parser errors
          if (xmlDoc.getElementsByTagName("parsererror").length > 0) continue;

          const onlineState = xmlDoc.getElementsByTagName("onlineState")[0]?.textContent || "offline";
          const stateMessage = xmlDoc.getElementsByTagName("stateMessage")[0]?.textContent || "Offline";
          const steamID = xmlDoc.getElementsByTagName("steamID")[0]?.textContent || "skdev";
          const avatarMedium = xmlDoc.getElementsByTagName("avatarMedium")[0]?.textContent || "";
          const memberSince = xmlDoc.getElementsByTagName("memberSince")[0]?.textContent || "";
          const hoursPlayed2Wk = xmlDoc.getElementsByTagName("hoursPlayed2Wk")[0]?.textContent || "0.0";
          const location = xmlDoc.getElementsByTagName("location")[0]?.textContent || "India";

          let state = "offline";
          let message = "Offline";
          let gameName = "";
          let gameIcon = "";
          let gameLogo = "";

          if (onlineState === "in-game") {
            state = "in-game";
            gameName = xmlDoc.getElementsByTagName("gameName")[0]?.textContent || "";
            message = gameName ? `Playing: ${gameName}` : "In-Game";
            gameIcon = xmlDoc.getElementsByTagName("gameIcon")[0]?.textContent || "";
            gameLogo = xmlDoc.getElementsByTagName("gameLogo")[0]?.textContent || "";
          } else if (onlineState === "online") {
            state = "online";
            message = "Online";
          }

          setSteamStatus({
            state,
            message,
            steamID,
            avatarMedium,
            memberSince,
            hoursPlayed2Wk,
            location,
            gameName,
            gameIcon,
            gameLogo
          });
          return;
        } catch {
          // Proxy unavailable or blocked; try next source or fall back to offline
        }
      }
      setSteamStatus({ state: "offline", message: "Offline", steamID: "skdev", hoursPlayed2Wk: "0.0" });
    };

    fetchSteamStatus();
  }, []);

  return (
    <>
      <Helmet>
        <title>Satya Kiran | Links & Bio</title>
        <meta name="description" content="Connect with Satya Kiran – Full-Stack & Android Developer, Gamer, and Freelance Engineer. Access developer portfolio, freelance services, blog, and social links." />
        <meta name="keywords" content="Satya Kiran, Satyakiran, developer bio, freelance developer, hire developer, Linktree, portfolio, gamer, web developer, Android developer, Play Store developer" />
        <link rel="canonical" href="https://satyakiran.vercel.app/bio" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Satya Kiran Portfolio" />
        <meta property="og:url" content="https://satyakiran.vercel.app/bio" />
        <meta property="og:title" content="Satya Kiran | Links & Bio" />
        <meta property="og:description" content="Connect with Satya Kiran – Full-Stack & Android Developer, Gamer, and Freelance Engineer. Access developer portfolio, freelance services, blog, and social links." />
        <meta property="og:image" content="https://satyakiran.vercel.app/og-card.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://satyakiran.vercel.app/bio" />
        <meta name="twitter:title" content="Bio & Links | Satya Kiran" />
        <meta name="twitter:description" content="Explore social links, gaming profiles, freelance services, and developer portfolio of Satya Kiran." />
        <meta name="twitter:image" content="https://satyakiran.vercel.app/og-card.png" />
        <meta name="twitter:creator" content="@satyakiran29" />
      </Helmet>

      <div className="b_container">
        <CodingBackground />
        <div className="b_card">
          <button
            type="button"
            className="b_qr-toggle"
            onClick={() => setQrOpen(true)}
            title="Show QR Code for /bio"
            aria-label="Show QR Code for Bio"
          >
            <FaQrcode />
          </button>
          <button
            type="button"
            className="b_theme-toggle"
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
          <div className="b_profile-image-container">
            <div className="b_glow-ring"></div>
            <img
              src="https://avatars.githubusercontent.com/u/87798342?v=4"
              alt="Profile"
              className="b_profile-pic"
            />
            <div className="status-badge">
              <div className="status-dot-container">
                <div className="status-dot"></div>
              </div>
              <div className="status-text-container">
                <span className="status-label">STATUS</span>
                <span className="status-text">Open for Work</span>
              </div>
            </div>
          </div>
          <h2 className="b_name gradient-text">Satya Kiran</h2>
          <p className="b_title">Gamer & Web Developer</p>

          <div className="b_info-buttons">
            <a href="https://satyakiran.vercel.app" className="b_info-button">
              <FaGlobe /> Website
            </a>
            <a href="/freelance" className="b_info-button b_info-button--accent">
              <FaBriefcase /> Freelance Services
            </a>
            <a href="/mygamelist" className="b_info-button">
              <FaGamepad /> MyGameList
            </a>
            <a href="https://satyakiran-blog.vercel.app" className="b_info-button">
              <FaBookOpen /> Blog Website
            </a>
            <a href="mailto:satyakiran296@gmail.com" className="b_info-button">
              <FaEnvelope /> Email Me
            </a>
          </div>

          <div className="b_social-links">
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="b_social-button b_resume">
              <FaFileAlt /> Resume / CV
            </a>
            <a href="https://www.linkedin.com/in/satyakiran29/" className="b_social-button b_linkedin" target="_blank" rel="noopener noreferrer">
              <FaLinkedin /> Linkedin
            </a>
            <a href="https://discord.com/users/skdev29" className="b_social-button b_discord" target="_blank" rel="noopener noreferrer">
              <FaDiscord /> Discord
            </a>

            <a href="https://www.t.me/skdev1/" className="b_social-button b_telegram" target="_blank" rel="noopener noreferrer">
              <FaTelegram /> Telegram
            </a>
            <div className={`b_steam-container ${showSteamCard ? "expanded" : ""}`}>
              <a href="https://steamcommunity.com/id/skdev29/" className="b_social-button b_steam" target="_blank" rel="noopener noreferrer">
                <FaSteam /> Steam
                {steamStatus.state !== "loading" && (
                  <span className={`b_steam-badge ${steamStatus.state}`}>
                    {steamStatus.state === "in-game" ? "In-Game" : steamStatus.message}
                  </span>
                )}
                {steamStatus.state !== "loading" && (
                  <span 
                    className="b_steam-chevron"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowSteamCard(!showSteamCard);
                    }}
                    aria-label="Toggle Steam Info"
                  >
                    <FaChevronDown style={{ transform: showSteamCard ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform var(--transition-fast)' }} />
                  </span>
                )}
              </a>
              {steamStatus.state !== "loading" && (
                <div className="b_steam-details-card">
                  <div className="b_steam-details-header">
                    {steamStatus.avatarMedium && (
                      <img src={steamStatus.avatarMedium} alt="Steam Avatar" className="b_steam-avatar" />
                    )}
                    <div className="b_steam-meta">
                      <h4>{steamStatus.steamID}</h4>
                      <p className="b_steam-location">{steamStatus.location}</p>
                    </div>
                    <span className={`b_steam-indicator ${steamStatus.state}`}></span>
                  </div>
                  <div className="b_steam-details-body">
                    {steamStatus.memberSince && (
                      <div className="b_steam-info-row">
                        <span className="b_steam-info-label">Member Since</span>
                        <span className="b_steam-info-value">{steamStatus.memberSince}</span>
                      </div>
                    )}
                    <div className="b_steam-info-row">
                      <span className="b_steam-info-label">Playtime (2w)</span>
                      <span className="b_steam-info-value">{steamStatus.hoursPlayed2Wk} hrs</span>
                    </div>
                    {steamStatus.state === "in-game" && (
                      <div className="b_steam-game-highlight">
                        {steamStatus.gameIcon && (
                          <img src={steamStatus.gameIcon} alt="Game Icon" className="b_steam-game-icon" />
                        )}
                        <div className="b_steam-game-meta">
                          <span className="b_steam-game-label">Currently Playing</span>
                          <span className="b_steam-game-name">{steamStatus.gameName}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <a href="https://www.instagram.com/skdev29/" className="b_social-button b_instagram" target="_blank" rel="noopener noreferrer">
              <FaInstagram /> Instagram (Creative)
            </a>
            <a href="https://www.instagram.com/satyakiran29/" className="b_social-button b_instagram" target="_blank" rel="noopener noreferrer">
              <FaInstagram /> Instagram (Personal)
            </a>
            <a href="https://play.google.com/store/apps/dev?id=9166037782169864125" className="b_social-button b_playstore b_playstore-button" target="_blank" rel="noopener noreferrer">
              <FaGooglePlay /> Play Store
            </a>
            <a href="https://myanimelist.net/profile/satyakiran29" className="b_social-button b_myanimelist" target="_blank" rel="noopener noreferrer">
              MyAnimeList
            </a>
          </div>
        </div>
      </div>

      {qrOpen && (
        <div
          className="b_qr-overlay"
          onClick={() => setQrOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Bio QR Code"
        >
          <div className="b_qr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="b_qr-header">
              <span className="b_qr-title">Scan to Connect</span>
              <button
                type="button"
                className="b_qr-close"
                onClick={() => setQrOpen(false)}
                aria-label="Close QR modal"
              >
                <FaTimes />
              </button>
            </div>
            <div className="b_qr-frame">
              <img
                src={bioQrSvg}
                alt="QR code for satyakiran.vercel.app/bio"
                className="b_qr-img"
              />
            </div>
            <p className="b_qr-url">satyakiran.vercel.app/bio</p>
            <div className="b_qr-actions">
              <button
                type="button"
                className="b_info-button"
                onClick={() => {
                  navigator.clipboard?.writeText("https://satyakiran.vercel.app/bio");
                  setCopiedBioLink(true);
                  setTimeout(() => setCopiedBioLink(false), 1800);
                }}
              >
                {copiedBioLink ? <FaCheck /> : <FaCopy />}
                <span>{copiedBioLink ? "Copied!" : "Copy URL"}</span>
              </button>
              <a
                href="/bio-qr.png"
                download="satyakiran-bio-qr.png"
                className="b_info-button b_info-button--accent"
              >
                <FaDownload /> Save PNG
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileCard;
