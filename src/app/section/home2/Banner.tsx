"use client";
import React from "react";
import Link from "next/link";
import CounterUp from '../../components/elements/CounterUp';

const counters = [
  { value: 45 },
  { value: 62 },   
];

export default function BannerSectionTwo() {
  return (
        <section className="banner-section-two">
          <div className="bg-image bg"><img src="/assets/images/banner/2.jpg" alt=""/></div>
          <div className="inner-container">
            <div className="content-box">
              <div className="h1 title denge-words">Trusted Digital Banking for Smart Organizations</div>
              <Link href="/page-about" className="btn-style-one">
                <span className="left-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                <span className="btn-title">Discover More</span>
                <span className="right-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
              </Link>
            </div>
            <div className="banner-info-box">
              <div className="count-info">
                <div className="count-box"><CounterUp end={counters[0].value} />%</div>
                <div className="h5 title">Verified Users</div>
                <div className="text">Reduction in <br/>Operational Costs</div>
              </div>
              <div className="count-info-two">
                <div className="count-box"><CounterUp end={counters[1].value} />%</div>
                <div className="h5 title">Verified Users</div>
                <div className="text">Faster Transaction <br/>Processing</div>
              </div>
            </div>
          </div>
        </section>
  );
}