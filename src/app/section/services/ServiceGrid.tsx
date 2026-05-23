"use client";
import React from "react";
import Link from "next/link";

export default function ServiceSection() {
  return (
        <section className="service-section-h1 mt-120 mb-120">
          <div className="large-container">
            <div className="outer-box">
              <div className="bg-image bg"><img src="/assets/images/banner/1.jpg" alt=""/></div>
              <div className="row">
                <div className="col-xxl-3 col-xl-4 col-md-6">
                  <div className="service-block">
                    <div className="inner-block">
                      <div className="image"><img src="/assets/images/resource/service1-2.jpg" alt=""/></div>
                      <div className="icon"><img src="/assets/images/icons/service1-1.png" alt=""/></div>
                      <div className="content-box">
                        <div className="inner-box">
                          <div className="h4 title"><Link href="/page-service-details">Digital Banking Services</Link></div>
                          <div className="text">It is a long established fact that a reader will be distracted by the readable content</div>
                          <Link href="/page-service-details" className="btn-more"><span className="btn-title">Learn More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-xl-4 col-md-6">
                  <div className="service-block">
                    <div className="inner-block">
                      <div className="image"><img src="/assets/images/resource/service1-1.jpg" alt=""/></div>
                      <div className="icon"><img src="/assets/images/icons/service1-2.png" alt=""/></div>
                      <div className="content-box">
                        <div className="inner-box">
                          <div className="h4 title"><Link href="/page-service-details">Global Transfers</Link></div>
                          <div className="text">It is a long established fact that a reader will be distracted by the readable content</div>
                          <Link href="/page-service-details" className="btn-more"><span className="btn-title">Learn More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-xl-4 col-md-6">
                  <div className="service-block">
                    <div className="inner-block">
                      <div className="image"><img src="/assets/images/resource/service1-3.jpg" alt=""/></div>
                      <div className="icon"><img src="/assets/images/icons/service1-3.png" alt=""/></div>
                      <div className="content-box">
                        <div className="inner-box">
                          <div className="h4 title"><Link href="/page-service-details">Banking Solution</Link></div>
                          <div className="text">It is a long established fact that a reader will be distracted by the readable content</div>
                          <Link href="/page-service-details" className="btn-more"><span className="btn-title">Learn More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-xl-4 col-md-6">
                  <div className="service-block">
                    <div className="inner-block">
                      <div className="image"><img src="/assets/images/resource/service1-4.jpg" alt=""/></div>
                      <div className="icon"><img src="/assets/images/icons/service1-4.png" alt=""/></div>
                      <div className="content-box">
                        <div className="inner-box">
                          <div className="h4 title"><Link href="/page-service-details">Fraud Protection</Link></div>
                          <div className="text">It is a long established fact that a reader will be distracted by the readable content</div>
                          <Link href="/page-service-details" className="btn-more"><span className="btn-title">Learn More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                        </div>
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