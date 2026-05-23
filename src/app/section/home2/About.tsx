"use client";

import React from "react";
import Link from "next/link";
import CounterUp from "../../components/elements/CounterUp";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const missionSlides = [
  "Our mission is to transform the way individuals and businesses interact with money by delivering secure, transparent, and technology-driven financial solutions. We are committed to simplifying digital banking through innovation, advanced security.",
  "We empower customers with modern financial tools that combine reliability, compliance, and user-focused design to create seamless banking experiences across the globe.",
  "By leveraging cutting-edge technologies, we help businesses and individuals manage their finances with confidence, efficiency, and complete peace of mind.",
];

const aboutFeatures = [
  "Advanced Bank-Grade Protection System",
  "AI-Powered Fraud Detection Technology",
  "Instant Domestic & International Transfers",
  "Global Cross-Border Payment Solutions",
];

export default function AboutSectionTwo() {
  return (
    <section className="about-section-two">
      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">Who We Are</div>
          <div className="h2 title text-reveal-anim">
            Building a Trusted Digital Financial Ecosystem Focused on Innovation,
            Compliance, and Long-Term Customer Success
          </div>
        </div>
        <div className="row g-4">
          <div className="col-xl-4 col-md-6">
            <div className="about-image">
              <img
                src="/assets/images/resource/about2.jpg"
                alt="About Us"
                className="img-fluid"
              />
            </div>
          </div>
          <div className="col-xl-4 col-md-6">
            <div className="about-content">
              <div className="h6 sub-title">Our Mission</div>
              <Swiper
                modules={[Navigation, Autoplay]}
                className="about-content-swiper p-0"
                slidesPerView={1}
                loop={true}
                speed={1000}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                navigation={{
                  prevEl: ".array-prev",
                  nextEl: ".array-next",
                }}>
                {missionSlides.map((text, index) => (
                  <SwiperSlide key={index}>
                    <div className="text">{text}</div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="array-button">
                <button className="array-prev">
                  <i className="fa-regular fa-angle-left"></i>
                </button>
                <button className="array-next">
                  <i className="fa-regular fa-angle-right"></i>
                </button>
              </div>
              <div className="shape1">
                <img
                  src="/assets/images/icons/shape1.png"
                  alt="Shape"
                />
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-8">
            <div className="about-info-outer">
              <div className="about-list-box">
                <ul className="about-list">
                  {aboutFeatures.map((feature, index) => (
                    <li key={index}>
                      <i className="fa-solid fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/page-about" className="btn-style-one">
                  <span className="left-arrow">
                    <i className="fa-regular fa-arrow-up-right"></i>
                  </span>
                  <span className="btn-title">Discover More</span>
                  <span className="right-arrow">
                    <i className="fa-regular fa-arrow-up-right"></i>
                  </span>
                </Link>
              </div>
              {/* Experience Box */}
              <div className="experience-two">
                <div className="expe-image">
                  <img
                    src="/assets/images/resource/expe1-1.jpg"
                    alt="Experience"
                    className="img-fluid"
                  />
                </div>
                <div className="counter">
                  <div className="count-box">
                    <span className="count-text">
                      <CounterUp end={25} />
                    </span>
                    +
                  </div>
                  <div className="h6 count-title">
                    Years of Work Experience
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}