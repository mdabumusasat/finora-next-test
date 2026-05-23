"use client";
import React from "react";
import Link from "next/link";
import CounterUp from "../../components/elements/CounterUp";

export default function CtaSectionTwo() {
  return (
        <section className="cta-section">
          <div className="bg-image bg tm-gsap-img-parallax"><img src="/assets/images/background/4.jpg" alt=""/></div>
          <div className="container">
            <div className="inner-container">
              <div className="h2 title">We Secure Every Transaction with Advanced Technology.</div>
              <div className="why-choose-box">
                <div className="counter-box">
                  <div className="h5 sub-title">Up to</div>
                  <div className="count-box"><CounterUp end={99} />%</div>
                  <div className="h5 title-count">Platform uptime and real-time fraud monitoring accuracy</div>
                </div>
                <div className="button-box">
                  <Link href="/" className="btn-style-one">
                    <span className="left-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                    <span className="btn-title">Protect Your Finances Today </span>
                    <span className="right-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
}