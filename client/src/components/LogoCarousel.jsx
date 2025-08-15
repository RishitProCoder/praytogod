// src/components/LogoCarousel.jsx
import React from "react";
import "./LogoCarousel.css";

import facebook from "../assets/facebook.svg";
import slack from "../assets/slack.svg";
import netflix from "../assets/netflix.svg";
import google from "../assets/google.svg";
import linkedin from "../assets/linkedin.svg";
import framer from "../assets/framer.svg";
import instagram from "../assets/instagram.svg";

export default function LogoCarousel() {
  const logos = [
    { src: facebook, blend: true },
    { src: slack, blend: false },
    { src: netflix, blend: false },
    { src: google, blend: true },
    { src: linkedin, blend: false },
    { src: framer, blend: true },
    { src: instagram, blend: false },
  ];

  return (
    <div className="logo-carousel">
      <div
        className="logo-track"
        style={{ width: `${logos.length * 2 * 200}px` }}
      >
        {logos.concat(logos).map((logo, index) => (
          <div className="logo" key={index}>
            <img
              src={logo.src}
              alt={`logo-${index}`}
              className={logo.blend ? "blend-logo" : ""}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
