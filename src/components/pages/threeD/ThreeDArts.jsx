import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaCube,
  FaInstagram,
  FaImage,
  FaVideo,
  FaPlay,
  FaExternalLinkAlt,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
} from "react-icons/fa";
import { SiBlender } from "react-icons/si";
import { BLENDER_PROFILE, getBlenderArts } from "../../../data/blenderArtsData";
import "./threeDArts.css";

const FILTER_TABS = [
  { key: "all", label: "All Works" },
  { key: "image", label: "Render Images" },
  { key: "video", label: "Render Videos" },
];

const ThreeDArts = () => {
  const arts = useMemo(() => getBlenderArts(), []);
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedType, setSelectedType] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);

  const typeCounts = useMemo(
    () => ({
      all: arts.length,
      image: arts.filter((a) => a.type === "image").length,
      video: arts.filter((a) => a.type === "video").length,
    }),
    [arts]
  );

  const visibleArts = useMemo(() => {
    if (selectedType === "all") return arts;
    return arts.filter((a) => a.type === selectedType);
  }, [arts, selectedType]);

  const openModal = useCallback(
    (item) => {
      const idx = visibleArts.findIndex((a) => a.id === item.id);
      if (idx === -1) return;
      setActiveIndex(idx);
      const next = new URLSearchParams(searchParams);
      next.set("render", item.id);
      setSearchParams(next, { replace: true });
    },
    [visibleArts, searchParams, setSearchParams]
  );

  const closeModal = useCallback(() => {
    setActiveIndex(null);
    if (searchParams.has("render")) {
      const next = new URLSearchParams(searchParams);
      next.delete("render");
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleArts.length === 0) return null;
      const nextIdx = (prev - 1 + visibleArts.length) % visibleArts.length;
      const next = new URLSearchParams(searchParams);
      next.set("render", visibleArts[nextIdx].id);
      setSearchParams(next, { replace: true });
      return nextIdx;
    });
  }, [visibleArts, searchParams, setSearchParams]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleArts.length === 0) return null;
      const nextIdx = (prev + 1) % visibleArts.length;
      const next = new URLSearchParams(searchParams);
      next.set("render", visibleArts[nextIdx].id);
      setSearchParams(next, { replace: true });
      return nextIdx;
    });
  }, [visibleArts, searchParams, setSearchParams]);

  useEffect(() => {
    const param = searchParams.get("render");
    if (!param || visibleArts.length === 0) return;
    const found = visibleArts.findIndex((a) => a.id === param);
    if (found !== -1) setActiveIndex(found);
  }, [searchParams, visibleArts]);

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? visibleArts[activeIndex] : null;

  return (
    <div className="td-section">
      <div className="td-header">
        <span className="td-eyebrow">
          <SiBlender /> {BLENDER_PROFILE.software}
        </span>
        <h2 className="td-heading">3D Arts &amp; Blender Renders</h2>
        <p className="td-subtitle">
          Still exploring and learning 3D in Blender — not a pro, just experimenting with modeling, lighting, and animation to improve render by render.
        </p>
        <div className="td-header-actions">
          <a
            href={BLENDER_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="td-ig-profile-btn"
          >
            <FaInstagram />
            <span>Follow {BLENDER_PROFILE.handle} on Instagram</span>
            <FaExternalLinkAlt className="td-ext-icon" />
          </a>
        </div>
      </div>

      {arts.length > 0 ? (
        <>
          <div className="td-filter-row" role="tablist" aria-label="Filter 3D renders by media type">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selectedType === tab.key}
                onClick={() => {
                  setSelectedType(tab.key);
                  setActiveIndex(null);
                }}
                className={`td-filter-pill${selectedType === tab.key ? " active" : ""}`}
              >
                {tab.key === "image" && <FaImage />}
                {tab.key === "video" && <FaVideo />}
                {tab.key === "all" && <FaCube />}
                <span>{tab.label}</span>
                <span className="td-filter-count">{typeCounts[tab.key]}</span>
              </button>
            ))}
          </div>

          <div className={`td-grid${visibleArts.length === 1 ? " td-grid--single" : ""}`}>
            {visibleArts.map((item) => (
              <article
                key={item.id}
                className="td-card"
                onClick={() => openModal(item)}
                role="button"
                tabIndex={0}
                aria-label={`View ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(item);
                  }
                }}
              >
                <div className="td-media-wrap">
                  {item.type === "video" ? (
                    <>
                      <video
                        src={`${item.src}#t=0.5`}
                        poster={item.poster || undefined}
                        className="td-media"
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0.5;
                        }}
                      />
                      <span className="td-type-badge td-type-badge--video">
                        <FaPlay /> Render Video
                      </span>
                    </>
                  ) : (
                    <>
                      <img
                        src={item.src}
                        alt={item.title}
                        className="td-media"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="td-type-badge">
                        <FaImage /> Render
                      </span>
                    </>
                  )}
                  {item.engine && <span className="td-engine-badge">{item.engine}</span>}
                </div>

                <div className="td-card-body">
                  <div className="td-card-top">
                    <h3 className="td-card-title">{item.title}</h3>
                    {item.date && (
                      <span className="td-card-date">
                        <FaCalendarAlt /> {item.date}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="td-card-desc">{item.description}</p>
                  )}
                  {item.learnings?.length > 0 && (
                    <div className="td-learning-tags">
                      {item.learnings.map((tag) => (
                        <span key={tag} className="td-learning-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="td-card-footer">
                    <span className="td-card-category">{item.category}</span>
                    {item.instagramUrl && (
                      <a
                        href={item.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="td-card-ig-link"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${item.title} on Instagram`}
                      >
                        <FaInstagram />
                        <span>Post</span>
                        <FaExternalLinkAlt className="td-ext-icon" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="td-studio-card">
          <div className="td-studio-icon-wrap" aria-hidden="true">
            <SiBlender />
          </div>
          <div className="td-studio-content">
            <h3 className="td-studio-title">Blender Studio Feed</h3>
            <p className="td-studio-desc">
              See latest Cycles renders, turntable animations, and 3D lighting studies on{" "}
              <a
                href={BLENDER_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="td-inline-link"
              >
                {BLENDER_PROFILE.handle}
              </a>
              , or drop your `.webp` / `.png` images and `.mp4` render videos into{" "}
              <code>src/data/blender/</code> (with optional Instagram post links in{" "}
              <code>src/data/blenderArtsData.js</code>) to render them directly here.
            </p>
            <div className="td-studio-tags">
              <span className="td-studio-tag">
                <FaImage /> Render Images
              </span>
              <span className="td-studio-tag">
                <FaVideo /> Render Videos
              </span>
              <span className="td-studio-tag">
                <FaInstagram /> Instagram Post Links
              </span>
            </div>
          </div>
          <a
            href={BLENDER_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="td-studio-cta"
          >
            <FaInstagram /> View on Instagram <FaExternalLinkAlt className="td-ext-icon" />
          </a>
        </div>
      )}

      {activeItem && (
        <div
          className="td-modal-overlay"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div className="td-modal" onClick={(e) => e.stopPropagation()}>
            <div className="td-modal-header">
              <div className="td-modal-meta">
                <span className="td-modal-title">{activeItem.title}</span>
                <span className="td-modal-pill">{activeItem.engine}</span>
              </div>
              <div className="td-modal-actions">
                {activeItem.instagramUrl && (
                  <a
                    href={activeItem.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="td-modal-ig"
                  >
                    <FaInstagram /> View Post <FaExternalLinkAlt className="td-ext-icon" />
                  </a>
                )}
                <button
                  type="button"
                  className="td-modal-close"
                  onClick={closeModal}
                  aria-label="Close render preview"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div className={`td-modal-stage${visibleArts.length > 1 ? " td-modal-stage--with-nav" : ""}`}>
              {visibleArts.length > 1 && (
                <button
                  type="button"
                  className="td-modal-nav td-modal-nav--prev"
                  onClick={showPrev}
                  aria-label="Previous 3D render"
                >
                  <FaChevronLeft />
                </button>
              )}

              {activeItem.type === "video" ? (
                <video
                  key={activeItem.id}
                  src={activeItem.src}
                  poster={activeItem.poster || undefined}
                  className="td-modal-media"
                  controls
                  autoPlay
                  loop
                  playsInline
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="td-modal-media"
                />
              )}

              {visibleArts.length > 1 && (
                <button
                  type="button"
                  className="td-modal-nav td-modal-nav--next"
                  onClick={showNext}
                  aria-label="Next 3D render"
                >
                  <FaChevronRight />
                </button>
              )}
            </div>

            {(activeItem.description || activeItem.date || activeItem.learnings?.length > 0) && (
              <div className="td-modal-footer">
                <div className="td-modal-footer-meta">
                  <span className="td-card-category">{activeItem.category}</span>
                  {activeItem.date && (
                    <span className="td-card-date">
                      <FaCalendarAlt /> {activeItem.date}
                    </span>
                  )}
                </div>
                {activeItem.description && (
                  <p className="td-modal-desc">{activeItem.description}</p>
                )}
                {activeItem.learnings?.length > 0 && (
                  <div className="td-learning-tags">
                    {activeItem.learnings.map((tag) => (
                      <span key={tag} className="td-learning-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreeDArts;
