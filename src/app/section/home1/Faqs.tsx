"use client";

import React, { useState } from "react";
import Link from "next/link";

const faqItems = [
  {
    question: "Is my money safe on your platform?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is.",
  },
  {
    question: "How long do transfers take?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is.",
  },
  {
    question: "What security measures do you use?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is.",
  },
  {
    question: "Can businesses use this platform?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is.",
  },
  {
    question: "Is customer support available 24/7?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is.",
  },
];

export default function FaqSection() {
  // Default active item is the 3rd one (index 2), matching the original HTML
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="faqs-section p-0">
      <div className="inner-container">
        <div className="bg-image bg">
          <img
            src="/assets/images/background/2.png"
            alt="Background"
            className="object-cover"
          />
        </div>

        <div className="container">
          {/* Section Title */}
          <div className="sec-title text-center">
            <div className="sub-title">FAQ</div>
            <div className="h2 title text-reveal-anim">
              Your Most Important Questions
              <br className="d-none d-lg-block" />
              Answered Here
            </div>
          </div>

          <div className="row">
            {/* FAQ Accordion */}
            <div className="col-xl-6">
              <div className="accordion-style1">
                <ul className="accordion-box denge-fade">
                  {faqItems.map((item, index) => (
                    <li
                      key={index}
                      className={`accordion block ${
                        activeIndex === index ? "active-block" : ""
                      }`}
                    >
                      <div
                        className={`acc-btn ${
                          activeIndex === index ? "active" : ""
                        }`}
                        onClick={() => toggleAccordion(index)}
                        style={{ cursor: "pointer" }}
                      >
                        {item.question}
                        <div
                          className={`icon ${
                            activeIndex === index
                              ? "fal fa-minus"
                              : "fal fa-plus"
                          }`}
                        ></div>
                      </div>
                      <div
                        className={`acc-content ${
                          activeIndex === index ? "current" : ""
                        }`}
                        style={{
                          display:
                            activeIndex === index ? "block" : "none",
                        }}>
                        <div className="content">
                          <div className="text">{item.answer}</div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="images-column">
                <div className="inner-column">
                  <div className="shape1 bounce-x">
                    <img
                      src="/assets/images/icons/shape4.png"
                      alt="Shape"
                    />
                  </div>
                  <div className="image">
                    <img
                      src="/assets/images/resource/faq1.jpg"
                      alt="FAQ"
                      className="img-fluid"
                    />
                  </div>
                  <div className="content-box">
                    <div className="h3 title">
                      Have Any Question on Your Minds?
                    </div>
                    <Link href="/page-contact" className="btn-style-one">
                      <span className="left-arrow">
                        <i className="fa-regular fa-arrow-up-right"></i>
                      </span>
                      <span className="btn-title">Send Mail</span>
                      <span className="right-arrow">
                        <i className="fa-regular fa-arrow-up-right"></i>
                      </span>
                    </Link>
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