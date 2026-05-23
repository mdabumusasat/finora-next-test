"use client";
import React from "react";
import Link from "next/link";


export default function BlogSection() {
  return (
   
        <section className="blog-section pb-70">
          <div className="container">
            <div className="row">
              <div className="blog-block col-xl-4 col-md-6">
                <div className="inner-block mb-50">
                  <div className="image"><Link href="/news-details"><img src="/assets/images/resource/blog1-1.jpg" alt=""/><img src="/assets/images/resource/blog1-1.jpg" alt=""/></Link></div>
                  <div className="content">
                    <div className="h6 category">DigitalBanking</div>
                    <div className="h4 title"><Link href="/news-details">The Future of Digital Banking: Trends Shaping 2026</Link></div>
                    <Link href="/news-details" className="btn-more"><span className="btn-title">Read More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                  </div>
                </div>
              </div>
              <div className="blog-block col-xl-4 col-md-6">
                <div className="inner-block mb-50">
                  <div className="image"><Link href="/news-details"><img src="/assets/images/resource/blog1-2.jpg" alt=""/><img src="/assets/images/resource/blog1-2.jpg" alt=""/></Link></div>
                  <div className="content">
                    <div className="h6 category">CyberSecurity</div>
                    <div className="h4 title"><Link href="/news-details">How AI is Strengthening Fraud Detection in Fintech</Link></div>
                    <Link href="/news-details" className="btn-more"><span className="btn-title">Read More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                  </div>
                </div>
              </div>
              <div className="blog-block col-xl-4 col-md-6">
                <div className="inner-block mb-50">
                  <div className="image"><Link href="/news-details"><img src="/assets/images/resource/blog1-3.jpg" alt=""/><img src="/assets/images/resource/blog1-3.jpg" alt=""/></Link></div>
                  <div className="content">
                    <div className="h6 category">FinancialSecurity</div>
                    <div className="h4 title"><Link href="/news-details">Understanding Regulatory Compliance in Financial Technology</Link></div>
                    <Link href="/news-details" className="btn-more"><span className="btn-title">Read More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                  </div>
                </div>
              </div>
              <div className="blog-block col-xl-4 col-md-6">
                <div className="inner-block mb-50">
                  <div className="image"><Link href="/news-details"><img src="/assets/images/resource/blog1-2.jpg" alt=""/><img src="/assets/images/resource/blog1-2.jpg" alt=""/></Link></div>
                  <div className="content">
                    <div className="h6 category">CyberSecurity</div>
                    <div className="h4 title"><Link href="/news-details">How AI is Strengthening Fraud Detection in Fintech</Link></div>
                    <Link href="/news-details" className="btn-more"><span className="btn-title">Read More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                  </div>
                </div>
              </div>
              <div className="blog-block col-xl-4 col-md-6">
                <div className="inner-block mb-50">
                  <div className="image"><Link href="/news-details"><img src="/assets/images/resource/blog1-3.jpg" alt=""/><img src="/assets/images/resource/blog1-3.jpg" alt=""/></Link></div>
                  <div className="content">
                    <div className="h6 category">FinancialSecurity</div>
                    <div className="h4 title"><Link href="/news-details">Understanding Regulatory Compliance in Financial Technology</Link></div>
                    <Link href="/news-details" className="btn-more"><span className="btn-title">Read More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                  </div>
                </div>
              </div>
              <div className="blog-block col-xl-4 col-md-6">
                <div className="inner-block mb-50">
                  <div className="image"><Link href="/news-details"><img src="/assets/images/resource/blog1-1.jpg" alt=""/><img src="/assets/images/resource/blog1-1.jpg" alt=""/></Link></div>
                  <div className="content">
                    <div className="h6 category">DigitalBanking</div>
                    <div className="h4 title"><Link href="/news-details">The Future of Digital Banking: Trends Shaping 2026</Link></div>
                    <Link href="/news-details" className="btn-more"><span className="btn-title">Read More</span> <i className="fa-light fa-arrow-up-right"></i></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
}