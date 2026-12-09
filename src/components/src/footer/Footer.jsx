/* global __BUILD_TIME_DISPLAY__, __BUILD_TIME_ISO__ */
import React, { useEffect, useState } from 'react';
import {
  FaTelegram,
  FaInstagram,
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaGooglePlay,
  FaClock
} from 'react-icons/fa';
import {
  FooterContainer,
  SocialMedia,
  SocialMediaWrap,
  WebsiteRights,
  LastUpdatedText,
  SocialIcons,
  SocialIconLink
} from './Footer.elements';

function Footer() {
  const CURRENT_RELEASE_DATE =
    typeof __BUILD_TIME_DISPLAY__ !== 'undefined'
      ? __BUILD_TIME_DISPLAY__
      : 'Dec 10, 2026, 12:18 AM';
  const [lastUpdated, setLastUpdated] = useState(CURRENT_RELEASE_DATE);
  const [currentTime, setCurrentTime] = useState('');
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Format current live time
    const updateCurrentTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }));
    };

    updateCurrentTime();
    const timer = setInterval(updateCurrentTime, 1000);

    // Fetch commit date or fallback
    const fetchLastCommit = async () => {
      try {
        const res = await fetch('https://api.github.com/repos/satyakiran29/satyakiran29.github.io/commits/main');
        if (res.ok) {
          const data = await res.json();
          const commitDateStr = data.commit?.committer?.date || data.commit?.author?.date;
          if (commitDateStr) {
            const commitDate = new Date(commitDateStr);
            const minimumDate = new Date(
              typeof __BUILD_TIME_ISO__ !== 'undefined'
                ? __BUILD_TIME_ISO__
                : '2026-12-10T00:18:00+05:30'
            );
            // Only update if remote GitHub commit is newer than the current build
            if (commitDate > minimumDate) {
              const formatted = commitDate.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
                timeZone: 'Asia/Kolkata'
              });
              setLastUpdated(formatted);
              return;
            }
          }
        }
      } catch (err) {
        console.warn('Using build timestamp for last updated:', err);
      }

      setLastUpdated(CURRENT_RELEASE_DATE);
    };

    fetchLastCommit();

    return () => clearInterval(timer);
  }, [CURRENT_RELEASE_DATE]);

  return (
    <FooterContainer>
      <SocialMedia>
        <SocialMediaWrap>
          <WebsiteRights>
            <span>Developed by Satya Kiran © {currentYear}</span>
            <span style={{ margin: '0 8px', opacity: 0.3 }}>•</span>
            <a href="/freelance" style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: 500 }} title="Freelance Services & Project Inquiries">
              Freelance & Hire
            </a>
            {lastUpdated && (
              <LastUpdatedText title={`Local Time: ${currentTime}`}>
                <FaClock style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', flexShrink: 0 }} />
                <span>Last updated: <b>{lastUpdated}</b></span>
              </LastUpdatedText>
            )}
          </WebsiteRights>
          <SocialIcons>
            <SocialIconLink href='https://www.t.me/skdev1/' target='_blank' rel='noopener noreferrer' aria-label='Telegram'>
              <FaTelegram />
            </SocialIconLink>
            <SocialIconLink href='https://www.instagram.com/satyakiran29/' target='_blank' rel='noopener noreferrer' aria-label='Instagram'>
              <FaInstagram />
            </SocialIconLink>
            <SocialIconLink href='https://github.com/satyakiran29' target='_blank' rel='noopener noreferrer' aria-label='Github'>
              <FaGithub />
            </SocialIconLink>
            <SocialIconLink href='https://twitter.com/' target='_blank' rel='noopener noreferrer' aria-label='Twitter'>
              <FaTwitter />
            </SocialIconLink>
            <SocialIconLink href='https://in.linkedin.com/in/satyakiran29' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'>
              <FaLinkedin />
            </SocialIconLink>
            <SocialIconLink href='https://play.google.com/store/apps/dev?id=9166037782169864125' target='_blank' rel='noopener noreferrer' aria-label='Play Console'>
              <FaGooglePlay />
            </SocialIconLink>
          </SocialIcons>
        </SocialMediaWrap>
      </SocialMedia>
    </FooterContainer>
  );
}

export default Footer;