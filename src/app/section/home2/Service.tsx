"use client";
import React from "react";
import Link from "next/link";

export default function ServiceSectionLayout2() {
  return (
        <section className="service-section">
          <div className="container">
            <div className="sec-title-outer">
              <div className="sec-title">
                <div className="sub-title">Our Service</div>
                <div className="h2 title text-reveal-anim">What We are Offering to Our Potential Client</div>
              </div>
              <div className="text-box">
                <div className="shape animation__rotateY"><img src="/assets/images/icons/shape5.png" alt=""/></div>
                <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
              </div>
            </div>
          </div>
          <div className="outer-box">
            <div className="row">
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-block-two">
                  <div className="inner-block">
                    <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                    <div className="content">
                      <div className="icon"><img src="/assets/images/icons/service2-icon1.png" alt=""/></div>
                      <div className="h4 title"><Link href="/page-service-details">Digital Banking Services</Link></div>
                      <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                    </div>
                    <ul className="services-list">
                      <li><i className="fa-solid fa-check"></i>Bank-Grade Security</li>
                      <li><i className="fa-solid fa-check"></i>End-to-End Encryption</li>
                      <li><i className="fa-solid fa-check"></i>Real-Time Transactions</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-block-two">
                  <div className="inner-block">
                    <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                    <div className="content">
                      <div className="icon"><img src="/assets/images/icons/service2-icon2.png" alt=""/></div>
                      <div className="h4 title"><Link href="/page-service-details">Global Transfers </Link></div>
                      <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                    </div>
                    <ul className="services-list">
                      <li><i className="fa-solid fa-check"></i>Bank-Grade Security</li>
                      <li><i className="fa-solid fa-check"></i>End-to-End Encryption</li>
                      <li><i className="fa-solid fa-check"></i>Real-Time Transactions</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-block-two">
                  <div className="inner-block">
                    <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                    <div className="content">
                      <div className="icon"><img src="/assets/images/icons/service2-icon3.png" alt=""/></div>
                      <div className="h4 title"><Link href="/page-service-details">Banking Solution</Link></div>
                      <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                    </div>
                    <ul className="services-list">
                      <li><i className="fa-solid fa-check"></i>Bank-Grade Security</li>
                      <li><i className="fa-solid fa-check"></i>End-to-End Encryption</li>
                      <li><i className="fa-solid fa-check"></i>Real-Time Transactions</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-block-two">
                  <div className="inner-block">
                    <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                    <div className="content">
                      <div className="icon"><img src="/assets/images/icons/service2-icon4.png" alt=""/></div>
                      <div className="h4 title"><Link href="/page-service-details">Fraud Protection</Link></div>
                      <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                    </div>
                    <ul className="services-list">
                      <li><i className="fa-solid fa-check"></i>Bank-Grade Security</li>
                      <li><i className="fa-solid fa-check"></i>End-to-End Encryption</li>
                      <li><i className="fa-solid fa-check"></i>Real-Time Transactions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="bottom-box">
              <div className="inner">
                <div className="icon"><img src="/assets/images/icons/power1.png" alt=""/></div><span className="text">We strive to lead the way in the caring. </span> <a href="page-service-details" className="btn-more">Know All Services  <i className="fa-light fa-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </section>
  );
}