"use client";

import React, { useState } from "react";
import Link from "next/link";
import NavLinks from "../NavLinks";
import MobileMenu from "../MobileMenu";

interface HeaderProps {
  handleOpen: () => void;
  handleRemove: () => void;
  handleRemove2: () => void;
  scroll: boolean;
  handleToggle?: () => void;
  searchToggle?: boolean;
}

const Header2: React.FC<HeaderProps> = ({ handleOpen, handleRemove, handleRemove2, scroll }): JSX.Element => {
    const [isSearchActive, setIsSearchActive] = useState(false);

    const handleToggle = () => {
      setIsSearchActive(!isSearchActive);
    };
  return (
    <>
    <header className={`main-header header-style-two ${scroll ? "fixed-header" : ""}`}>
      {/* <!-- Header Top --> */}
      <div className="header-top">
        <div className="inner-container">
          <div className="top-left">
            <ul className="list-style-one">
              <li><i className="fa-classic fa-solid fa-location-dot"></i> <Link href="#"> 1901 Thornridge Cir. Shiloh, Hawaii 81063</Link></li>
              <li><i className="fa-classic fa-solid fa-envelope"></i> <Link href="#"> Support@gmail.com</Link></li>
            </ul>
          </div>
          <div className="top-right">
            <div className="inner">
              <ul className="list-style-one">
                <li><i className="fa-solid fa-clock"></i> Mon - Fri:  9.00 am - 8.00pm </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Header Top --> */}

      <div className="header-lower">
        <div className="inner-container">
          {/* <!-- Main box --> */}
          <div className="main-box">
            <div className="logo-box">
              <div className="logo">
                <Link href="/"><img src="/assets/images/logo.png" alt="Logo" /></Link>
              </div>
            </div>

            {/* <!--Nav Box--> */}
            <div className="nav-outer">
              <nav className="nav main-menu">
                 <NavLinks extraClassName="main-menu-list" />
              </nav>
            </div>
            {/* <!-- Main Menu End--> */}
          </div>

          {/* <!-- Outer Box --> */}
          <div className="outer-box">

            <ul className="list-style-one">
              <li><i className="fa-classic fa-solid fa-location-dot"></i> <Link href="#"> 1901 Thornridge Shiloh, Hawaii 81063</Link></li>
              <li className="line"></li>
              <li><i className="fa-classic fa-solid fa-phone-flip"></i> <Link href="#"> +92 3800 8060</Link></li>
            </ul>

            <Link href="/page-contact" className="btn-style-two">
              <span className="btn-title">Get In Touch</span>
            </Link>

            {/* <!-- Sidebar Nav --> */}
            <div className="sidebar-nav mobile-nav-toggler" onClick={handleOpen}>
              <img src="/assets/images/icons/sidebar-nav.png" alt="" />
            </div>

            {/* <!-- Mobile Nav toggler --> */}
            <div className="mobile-nav-toggler" onClick={handleOpen}><span className="icon lnr-icon-bars"></span></div>
          </div>
        </div>
      </div>

      {/* <!-- Mobile Menu  --> */}
      <div className="mobile-menu">
        <div className="menu-backdrop" onClick={() => { handleRemove(); handleRemove2(); }} />
        <nav className="menu-box">
          <div className="upper-box">
            <div className="nav-logo">
              <Link href="/"><img src="/assets/images/logo2.png" alt="" title="" /></Link>
            </div>
            <div className="close-btn" onClick={() => { handleRemove(); handleRemove2(); }}><i className="icon fa fa-times"></i></div>
          </div>
          <ul className="navigation clearfix">
            <MobileMenu />
          </ul>
          <ul className="contact-list-one">
            <li>
              <i className="icon lnr-icon-phone-handset"></i>
              <span className="title">Call Now</span>
              <div className="text"><Link href="#">+92 (8800) - 98670</Link></div>
            </li>
            <li>
              <i className="icon lnr-icon-envelope1"></i>
              <span className="title">Send Email</span>
              <div className="text"><Link href="#">help@company.com</Link></div>
            </li>
            <li>
              <i className="icon lnr-icon-map-marker"></i>
              <span className="title">Address</span>
              <div className="text">66 Broklyant, New York India 3269</div>
            </li>
          </ul>
          <ul className="social-links">
            <li><Link href="#"><i className="fab fa-twitter"></i></Link></li>
            <li><Link href="#"><i className="fab fa-facebook-f"></i></Link></li>
            <li><Link href="#"><i className="fab fa-pinterest"></i></Link></li>
            <li><Link href="#"><i className="fab fa-instagram"></i></Link></li>
          </ul>
        </nav>
      </div>
      {/* <!-- End Mobile Menu --> */}

      {/* <!-- Header Search --> */}
      <div className={`search-popup ${isSearchActive ? "active" : ""}`}>
        <span className="search-back-drop" onClick={handleToggle} />
        <button className="close-search" onClick={handleToggle}><span className="fa fa-times"></span></button>
        <div className="search-inner">
          <form method="post" action="#">
            <div className="form-group">
              <input type="search" name="search-field" placeholder="Search..." />
              <button type="submit"><i className="fa fa-search"></i></button>
            </div>
          </form>
        </div>
      </div>
      {/* <!-- End Header Search --> */}

      {/* <!-- Sticky Header  --> */}
      <div className={`sticky-header ${scroll ? "fixed-header animated slideInDown" : ""}`}>
        <div className="container">
          <div className="inner-container">
            <div className="logo">
              <Link href="/" title=""><img src="/assets/images/logo.png" alt="" title="" /></Link>
            </div>

            {/* <!--Right Col--> */}
            <div className="nav-outer">
              {/* <!-- Main Menu --> */}
              <nav className="main-menu">
                <div className="navbar-collapse show collapse clearfix">
                  <ul className="navigation clearfix">
                    <NavLinks extraClassName="main-menu-list" />
                  </ul>
                </div>
              </nav>
              {/* <!-- Main Menu End--> */}

              {/* <!--Mobile Navigation Toggler--> */}
              <div className="mobile-nav-toggler" onClick={handleOpen}><span className="icon lnr-icon-bars"></span></div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- End Sticky Menu --> */}
    </header>
    {/* <!-- End Main Header --> */}

    <div id="smooth-wrapper"/>
      <div id="smooth-content"/>
    </>
  );
}

export default Header2;