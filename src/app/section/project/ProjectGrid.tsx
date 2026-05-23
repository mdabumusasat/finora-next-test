"use client";
import React from "react";
import Link from "next/link";

export default function ProjectsSection() {
  return (
      <section className="feature-section-five">
        <div className="inner-container">
          <div className="feature-outer-five des-feature-wrap">
            <div className="feature-block-five des-feature-panel">
              <div className="inner-block">
                <div className="feature-left-box">
                  <div className="icon"><img src="/assets/images/icons/feature4-1.png" alt=""/></div>
                  <div className="h3 title">Professional Finance Banking</div>
                </div>
                <div className="feature-center-box">
                  <div className="image"><img src="/assets/images/resource/feature5-1.jpg" alt=""/></div>
                  <div className="number">01 <span>.</span></div>
                </div>
                <div className="feature-right-box">
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <Link href="/page-project-details" className="view-details">View Details <i className="fa-light fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
            <div className="feature-block-five des-feature-panel">
              <div className="inner-block">
                <div className="feature-left-box">
                  <div className="icon"><img src="/assets/images/icons/feature4-2.png" alt=""/></div>
                  <div className="h3 title">Professional Finance Banking</div>
                </div>
                <div className="feature-center-box">
                  <div className="image"><img src="/assets/images/resource/feature5-2.jpg" alt=""/></div>
                  <div className="number">02 <span>.</span></div>
                </div>
                <div className="feature-right-box">
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <Link href="/page-project-details" className="view-details">View Details <i className="fa-light fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
            <div className="feature-block-five des-feature-panel">
              <div className="inner-block">
                <div className="feature-left-box">
                  <div className="icon"><img src="/assets/images/icons/feature4-3.png" alt=""/></div>
                  <div className="h3 title">Professional Finance Banking</div>
                </div>
                <div className="feature-center-box">
                  <div className="image"><img src="/assets/images/resource/feature5-3.jpg" alt=""/></div>
                  <div className="number">03 <span>.</span></div>
                </div>
                <div className="feature-right-box">
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <Link href="/page-project-details" className="view-details">View Details <i className="fa-light fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
            <div className="feature-block-five des-feature-panel">
              <div className="inner-block">
                <div className="feature-left-box">
                  <div className="icon"><img src="/assets/images/icons/feature4-4.png" alt=""/></div>
                  <div className="h3 title">Professional Finance Banking</div>
                </div>
                <div className="feature-center-box">
                  <div className="image"><img src="/assets/images/resource/feature5-4.jpg" alt=""/></div>
                  <div className="number">04 <span>.</span></div>
                </div>
                <div className="feature-right-box">
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <Link href="/page-project-details" className="view-details">View Details <i className="fa-light fa-arrow-right"></i></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}