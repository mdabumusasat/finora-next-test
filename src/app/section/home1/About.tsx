"use client";
import Link from "next/link";
import React from "react";
import CounterUp from '../../components/elements/CounterUp';

const counters = [
  { value: 25 },  
  { value: 4.5 },  
];

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="sec-title">
          <div className="sub-title">Who We Are</div>
          <div className="h2 title text-reveal-anim">We Are A Next-Generation Fintech Platform Committed To Transforming How Individuals And Businesses Manage Money.</div>
        </div>
        <div className="row">
          <div className="col-xl-7 col-lg-8">
            <div className="image-box">
              <div className="image"><img src="/assets/images/resource/about1.jpg" alt=""/></div>
              <div className="experience-one">
                <div className="count-box"><span className="count-text"><CounterUp end={counters[0].value} /></span>+</div>
                <div className="h6 count-title">Years of Work Experience</div>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-8">
            <div className="about-content2">
              <div className="h4 sub-title"><i className="icon fa-solid fa-plus"></i><span>Our Vision</span></div>
              <div className="swiper about-content-swiper2 p-0">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its laout. The point of using Lorem Ipsum is that normal </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its laout. The point of using Lorem Ipsum is that normal </div>
                  </div>
                </div>
              </div>
              <div className="pagination-content-swiper2"></div>
            </div>
            <div className="about-list-box">
              <div className="left-box">
                <ul className="about-list">
                  <li><i className="fa-solid fa-check"></i>Bank-Grade Security</li>
                  <li><i className="fa-solid fa-check"></i>End-to-End Encryption</li>
                  <li><i className="fa-solid fa-check"></i>Real-Time Transactions</li>
                  <li><i className="fa-solid fa-check"></i>Global Payment Access</li>
                </ul>
                <Link href="/page-about" className="btn-style-one">
                  <span className="left-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                  <span className="btn-title">Discover More</span>
                  <span className="right-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                </Link>
              </div>
              <div className="right-box">
                <div className="experience-three">
                  <div className="author-image"><img src="/assets/images/resource/about-author1.png" alt=""/></div>
                  <div className="count-box"><span className="count-text"><CounterUp end={counters[1].value} /></span>M+</div>
                  <div className="h6 count-title">Verified Users</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}