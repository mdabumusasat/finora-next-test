"use client";
import Link from "next/link";
import React from "react";

export default function FeatureSection() {
  return (
        <section className="feature-section p-0">
          <div className="container">
            <div className="feature-outer">
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon"><img src="/assets/images/icons/feature1-1.png" alt=""/></div>
                  <div className="h4 title"><Link href="/page-service-details">Smart Digital Wallet</Link></div>
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                </div>
              </div>
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon"><img src="/assets/images/icons/feature1-2.png" alt=""/></div>
                  <div className="h4 title"><Link href="/page-service-details">Investment Dashboard</Link></div>
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                </div>
              </div>
              <div className="feature-block">
                <div className="inner-block">
                  <div className="icon"><img src="/assets/images/icons/feature1-3.png" alt=""/></div>
                  <div className="h4 title"><Link href="/page-service-details">Advanced Security</Link></div>
                  <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  <i className="icon-plus fa-sharp fa-regular fa-plus"></i>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
}