import React from "react";
import "./Hero.css";
import heroImg from "../Assets/Frontend_Assets/hero_image.png";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="hero-bg">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT TEXT */}
          <div className="col-lg-6 col-md-6 hero-text">
            <p className="hero-top-text">NEW ARRIVALS ONLY</p>

            <h1 className="hero-title">
              new <span className="hero-hand"><i class="bi bi-award-fill text-info"></i></span><br />
              collections<br />
              for everyone
            </h1>

            <Link to='/product' className="btn hero-btn btn-danger mt-4">
              Latest Collection →
            </Link>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 col-md-6 hero-image text-end">
            <img src={heroImg} alt="Hero" className="hero-img" />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;
