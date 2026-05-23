"use client";
import React from "react";
import Link from "next/link";

export default function TeamSectionLayout2() {
  return (
        <section className="teams-section-two pt-0">
          <div className="container">
            <div className="row">
              <div className="col-xl-5 col-lg-8 col-md-10">
                <div className="sec-title-outer">
                  <div className="sec-title">
                    <div className="sub-title">Our Team</div>
                    <div className="h2 title">The Faces Behind Our <br className="d-none d-xxxl-block"/>Trusted Services</div>
                  </div>
                  <div className="text-box">
                    <div className="shape animation__rotateY"><img src="/assets/images/icons/shape5.png" alt=""/></div>
                    <div className="text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</div>
                  </div>
                  <Link href="/page-team-details" className="btn-style-one">
                    <span className="left-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                    <span className="btn-title">Discover More</span>
                    <span className="right-arrow"><i className="fa-regular fa-arrow-up-right"></i></span>
                  </Link>
                </div>
              </div>
              <div className="col-xl-6 offset-xl-1">
                <div className="row g-24">
                  <div className="col-md-6">
                    <div className="team-block-two pull-up">
                      <div className="inner-block">
                        <div className="image"><img src="/assets/images/resource/team3-1.png" alt=""/></div>
                        <div className="content">
                          <div className="inner">
                            <div className="info">
                              <div className="h5 title"><Link href="/page-team-details">James Carter</Link></div>
                              <div className="designation">Senior Cleaning</div>
                            </div>
                            <div className="socials-icon-box">
                              <div className="share-icon"><i className="fa-solid fa-share"></i></div>
                              <div className="socials-icon">
                                <Link href="#"><i className="fa-brands fa-facebook-f"></i></Link>
                                <Link href="#"><i className="fa-brands fa-twitter"></i></Link>
                                <Link href="#"><i className="fa-brands fa-youtube"></i></Link>
                                <Link href="#"><i className="fa-brands fa-pinterest-p"></i></Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="team-block-two">
                      <div className="inner-block">
                        <div className="image"><img src="/assets/images/resource/team3-2.png" alt=""/></div>
                        <div className="content">
                          <div className="inner">
                            <div className="info">
                              <div className="h5 title"><Link href="/page-team-details">Dianne Russell</Link></div>
                              <div className="designation">Senior Cleaning</div>
                            </div>
                            <div className="socials-icon-box">
                              <div className="share-icon"><i className="fa-solid fa-share"></i></div>
                              <div className="socials-icon">
                                <Link href="#"><i className="fa-brands fa-facebook-f"></i></Link>
                                <Link href="#"><i className="fa-brands fa-twitter"></i></Link>
                                <Link href="#"><i className="fa-brands fa-youtube"></i></Link>
                                <Link href="#"><i className="fa-brands fa-pinterest-p"></i></Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="team-block-two pull-up">
                      <div className="inner-block">
                        <div className="image"><img src="/assets/images/resource/team3-3.png" alt=""/></div>
                        <div className="content">
                          <div className="inner">
                            <div className="info">
                              <div className="h5 title"><Link href="/page-team-details">Floyd Miles</Link></div>
                              <div className="designation">Senior Cleaning</div>
                            </div>
                            <div className="socials-icon-box">
                              <div className="share-icon"><i className="fa-solid fa-share"></i></div>
                              <div className="socials-icon">
                                <Link href="#"><i className="fa-brands fa-facebook-f"></i></Link>
                                <Link href="#"><i className="fa-brands fa-twitter"></i></Link>
                                <Link href="#"><i className="fa-brands fa-youtube"></i></Link>
                                <Link href="#"><i className="fa-brands fa-pinterest-p"></i></Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="team-block-two">
                      <div className="inner-block">
                        <div className="image"><img src="/assets/images/resource/team3-4.png" alt=""/></div>
                        <div className="content">
                          <div className="inner">
                            <div className="info">
                              <div className="h5 title"><Link href="/page-team-details">Annette Black</Link></div>
                              <div className="designation">Senior Cleaning</div>
                            </div>
                            <div className="socials-icon-box">
                              <div className="share-icon"><i className="fa-solid fa-share"></i></div>
                              <div className="socials-icon">
                                <Link href="#"><i className="fa-brands fa-facebook-f"></i></Link>
                                <Link href="#"><i className="fa-brands fa-twitter"></i></Link>
                                <Link href="#"><i className="fa-brands fa-youtube"></i></Link>
                                <Link href="#"><i className="fa-brands fa-pinterest-p"></i></Link>
                              </div>
                            </div>
                          </div>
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