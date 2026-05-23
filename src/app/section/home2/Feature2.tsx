"use client";
import React from "react";
import Link from "next/link";

export default function FeatureSectionTwo() {
  return (
        <section className="feature-section-three pt-0">
          <div className="inner-container">
            <div className="row g-4 g-xl-0">
              <div className="col-xl-4 col-lg-6">
                <div className="feature-block-three">
                  <div className="inner-block">
                    <div className="sec-title light">
                      <div className="sub-title">Security & Compliance</div>
                      <div className="h2 title text-reveal-anim">Enterprise-Grade Security Built for Modern Finance</div>
                    </div>
                    <div className="bottom-box">
                      <div className="text">Our infrastructure follows global financial security standards with bank-grade encryption, regulatory compliance, and continuous fraud monitoring to ensure your funds and data remain safe at all times.</div>
                      <Link href="" className="btn-style-one">
                        <span className="left-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                        <span className="btn-title">Discover More</span>
                        <span className="right-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6">
                <div className="feature-block-six">
                  <div className="inner-block">
                    <div className="feature-icon-box">
                      <div className="feature-icon"><img src="/assets/images/icons/feature-icon2.png" alt=""/></div>
                      <div className="shape1"><img src="/assets/images/icons/shape8.png" alt=""/></div>
                    </div>
                    <div className="content-box">
                      <div className="h3 title">Multi-Layer Identify <br/>Protection Next-Gen Protocol </div>
                      <div className="feature-info-box">
                        <div className="feature-info">
                          <div className="icon"><img src="/assets/images/icons/feature-icon3.png" alt=""/></div>
                          <div className="h6 title">Biometric <br/>Login</div>
                        </div>
                        <div className="feature-info">
                          <div className="icon"><img src="/assets/images/icons/feature-icon4.png" alt=""/></div>
                          <div className="h6 title">OTP <br/>Codes</div>
                        </div>
                        <div className="feature-info">
                          <div className="icon"><img src="/assets/images/icons/feature-icon5.png" alt=""/></div>
                          <div className="h6 title">Device <br/>Authorization</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6">
                <div className="feature-image-block">
                  <img src="/assets/images/resource/feature3-2.jpg" alt=""/>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
}