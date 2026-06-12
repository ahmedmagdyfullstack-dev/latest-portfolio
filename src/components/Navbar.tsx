import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";
import { profile } from "../data/resume";
import { usePortfolioAudio } from "../context/AudioProvider";
import { MdVolumeOff, MdVolumeUp } from "react-icons/md";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const { enabled, ready, toggleAudio } = usePortfolioAudio();

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const elem = e.currentTarget as HTMLAnchorElement;
          const section = elem.getAttribute("data-href");
          const target =
            section === "#contact" ? ScrollTrigger.maxScroll(window) : section;
          smoother.scrollTo(target, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          AM
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {profile.email}
        </a>
        <div className="header-actions">
          <button
            className={`navbar-audio-toggle${
              enabled ? " navbar-audio-toggle-active" : ""
            }`}
            type="button"
            onClick={() => {
              toggleAudio();
            }}
            data-cursor="disable"
            aria-pressed={enabled}
            aria-label={
              enabled ? "Turn portfolio sound off" : "Turn portfolio sound on"
            }
            title={enabled ? "Sound on" : "Sound off"}
          >
            {enabled ? <MdVolumeUp /> : <MdVolumeOff />}
            <span>{enabled ? "Sound On" : ready ? "Sound Off" : "Enable Sound"}</span>
          </button>
          <ul>
            <li>
              <a data-href="#about" href="#about">
                <HoverLinks text="ABOUT" />
              </a>
            </li>
            <li>
              <a data-href="#work" href="#work">
                <HoverLinks text="WORK" />
              </a>
            </li>
            <li>
              <a data-href="#contact" href="#contact">
                <HoverLinks text="CONTACT" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
