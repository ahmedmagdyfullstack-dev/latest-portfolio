import "./styles/Work.css";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { work } from "../data/resume";
import { smoother } from "./Navbar";
import {
  MdArrowBack,
  MdArrowForward,
  MdArrowOutward,
  MdClose,
  MdFullscreen,
  MdFullscreenExit,
  MdRestartAlt,
  MdZoomIn,
  MdZoomOut,
} from "react-icons/md";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger, useGSAP);

type WorkItem = (typeof work)[number];
type ScrollLockState = {
  bodyOverflow: string;
  bodyOverflowY: string;
  htmlOverflow: string;
  smootherPaused: boolean;
};

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<WorkItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const scrollLockState = useRef<ScrollLockState | null>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(min-width: 1026px)", () => {
      const flex = document.querySelector(".work-flex");
      const container = document.querySelector(".work-container");

      if (!flex || !container) {
        return;
      }

      const getTranslateX = () =>
        Math.max(0, flex.scrollWidth - container.getBoundingClientRect().width);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          id: "work",
          invalidateOnRefresh: true,
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    });

    return () => media.revert();
  }, []);

  const openProject = (project: WorkItem, imageIndex = 0) => {
    setSelectedProject(project);
    setActiveImageIndex(imageIndex);
    setZoom(1);
    setIsFullscreen(false);
  };

  const closeProject = () => {
    unlockPageScroll();
    setSelectedProject(null);
    setZoom(1);
    setIsFullscreen(false);
  };

  const lockPageScroll = () => {
    if (scrollLockState.current) {
      return;
    }

    scrollLockState.current = {
      bodyOverflow: document.body.style.overflow,
      bodyOverflowY: document.body.style.overflowY,
      htmlOverflow: document.documentElement.style.overflow,
      smootherPaused: smoother?.paused() ?? false,
    };

    document.body.style.overflowY = "hidden";
    document.documentElement.style.overflow = "hidden";
    smoother?.paused(true);
  };

  const unlockPageScroll = () => {
    const previousState = scrollLockState.current;
    if (!previousState) {
      return;
    }

    document.body.style.overflow = previousState.bodyOverflow;
    document.body.style.overflowY = previousState.bodyOverflowY;
    document.documentElement.style.overflow = previousState.htmlOverflow;
    smoother?.paused(previousState.smootherPaused);
    scrollLockState.current = null;

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      ScrollSmoother.get()?.refresh(true);
    });
  };

  const updateImage = (nextIndex: number) => {
    if (!selectedProject) {
      return;
    }

    const imageCount = selectedProject.visuals.length;
    setActiveImageIndex((nextIndex + imageCount) % imageCount);
    setZoom(1);
  };

  const updateZoom = (delta: number) => {
    setZoom((currentZoom) =>
      Math.min(2.5, Math.max(0.75, Number((currentZoom + delta).toFixed(2))))
    );
  };

  useEffect(() => {
    if (selectedProject) {
      lockPageScroll();
    } else {
      unlockPageScroll();
    }

    return () => {
      unlockPageScroll();
    };
  }, [selectedProject]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!selectedProject) {
        return;
      }

      if (event.key === "Escape") {
        closeProject();
      }
      if (event.key === "ArrowLeft") {
        updateImage(activeImageIndex - 1);
      }
      if (event.key === "ArrowRight") {
        updateImage(activeImageIndex + 1);
      }
      if (event.key === "+" || event.key === "=") {
        updateZoom(0.25);
      }
      if (event.key === "-") {
        updateZoom(-0.25);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, activeImageIndex]);

  return (
    <div
      className={`work-section${
        selectedProject ? " work-section-detail-open" : ""
      }`}
      id="work"
    >
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {work.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>
                      {project.company} / {project.category}
                    </p>
                  </div>
                </div>
                <div className="work-meta">
                  <span>{project.role}</span>
                  <span>{project.period}</span>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <h4>Outcome</h4>
                <p>{project.outcome}</p>
                <button
                  className="work-detail-button"
                  type="button"
                  onClick={() => openProject(project)}
                  data-cursor="disable"
                >
                  Explore Work
                  <MdArrowOutward />
                </button>
              </div>
              <div className="work-gallery-preview">
                {project.visuals.slice(0, 4).map((image, imageIndex) => (
                  <button
                    className="work-preview-image"
                    type="button"
                    key={image}
                    onClick={() => openProject(project, imageIndex)}
                    data-cursor="disable"
                    aria-label={`Open ${project.company} screenshot ${imageIndex + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${project.company} ${project.name} screenshot ${
                        imageIndex + 1
                      }`}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="work-detail-backdrop" role="presentation">
          <button
            className="work-detail-backdrop-close"
            type="button"
            onClick={closeProject}
            aria-label="Close work details"
            data-cursor="disable"
          ></button>
          <section
            className={`work-detail-panel${
              isFullscreen ? " work-detail-panel--fullscreen" : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-detail-title"
          >
            <div className="work-detail-header">
              <div>
                <p>{selectedProject.company}</p>
                <h3 id="work-detail-title">{selectedProject.name}</h3>
                <span>
                  {selectedProject.role} / {selectedProject.period}
                </span>
              </div>
              <button
                className="work-detail-close"
                type="button"
                onClick={closeProject}
                aria-label="Close work details"
                data-cursor="disable"
              >
                <MdClose />
              </button>
            </div>
            <div className="work-detail-content">
              <div className="work-detail-copy">
                <h4>Experience</h4>
                <p>{selectedProject.experience}</p>
                <h4>Tools and features</h4>
                <p>{selectedProject.tools}</p>
                <h4>Outcome</h4>
                <p>{selectedProject.outcome}</p>
              </div>
              <div className="work-detail-media">
                <div className="work-carousel-toolbar">
                  <span>
                    {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                    {String(selectedProject.visuals.length).padStart(2, "0")}
                  </span>
                  <div>
                    <button
                      type="button"
                      onClick={() => updateZoom(-0.25)}
                      aria-label="Zoom out"
                      disabled={zoom <= 0.75}
                      data-cursor="disable"
                    >
                      <MdZoomOut />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      aria-label="Reset zoom"
                      disabled={zoom === 1}
                      data-cursor="disable"
                    >
                      <MdRestartAlt />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateZoom(0.25)}
                      aria-label="Zoom in"
                      disabled={zoom >= 2.5}
                      data-cursor="disable"
                    >
                      <MdZoomIn />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFullscreen((value) => !value)}
                      aria-label={
                        isFullscreen ? "Exit fullscreen view" : "Enter fullscreen view"
                      }
                      data-cursor="disable"
                    >
                      {isFullscreen ? <MdFullscreenExit /> : <MdFullscreen />}
                    </button>
                  </div>
                </div>
                <div
                  className="work-detail-carousel"
                  aria-label={`${selectedProject.company} screenshot carousel`}
                >
                  <button
                    className="work-carousel-arrow work-carousel-arrow-left"
                    type="button"
                    onClick={() => updateImage(activeImageIndex - 1)}
                    aria-label="Previous screenshot"
                    data-cursor="disable"
                  >
                    <MdArrowBack />
                  </button>
                  <div className="work-detail-stage">
                    <img
                      src={selectedProject.visuals[activeImageIndex]}
                      alt={`${selectedProject.company} ${
                        selectedProject.name
                      } visual ${activeImageIndex + 1}`}
                      style={{
                        height: `${zoom * 100}%`,
                        width: `${zoom * 100}%`,
                      }}
                    />
                  </div>
                  <button
                    className="work-carousel-arrow work-carousel-arrow-right"
                    type="button"
                    onClick={() => updateImage(activeImageIndex + 1)}
                    aria-label="Next screenshot"
                    data-cursor="disable"
                  >
                    <MdArrowForward />
                  </button>
                  <p>
                    {selectedProject.company} visual {activeImageIndex + 1} of{" "}
                    {selectedProject.visuals.length}
                  </p>
                </div>
                <div
                  className="work-detail-thumbnails"
                  aria-label="Choose screenshot"
                >
                  {selectedProject.visuals.map((image, imageIndex) => (
                    <button
                      className={
                        imageIndex === activeImageIndex ? "active" : undefined
                      }
                      type="button"
                      onClick={() => updateImage(imageIndex)}
                      key={`${image}-thumb`}
                      data-cursor="disable"
                      aria-label={`Show screenshot ${imageIndex + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${selectedProject.company} thumbnail ${
                          imageIndex + 1
                        }`}
                        loading="lazy"
                      />
                      <span>{String(imageIndex + 1).padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default Work;
