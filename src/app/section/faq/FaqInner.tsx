"use client";

import React, { useState } from "react";

export default function FaqSection() {
  const faqs = [
    {
      question: "Is my money safe on your platform?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more.",
    },
    {
      question: "How long do transfers take?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more.",
    },
    {
      question: "What security measures do you use?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more.",
    },
    {
      question: "Can businesses use this platform?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more.",
    },
    {
      question: "Is customer support available 24/7?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more.",
    },
  ];

  const [activeLeft, setActiveLeft] = useState<number | null>(2);
  const [activeRight, setActiveRight] = useState<number | null>(2);

  const toggleAccordion = (index: number, side: "left" | "right") => {
    if (side === "left") {
      setActiveLeft(activeLeft === index ? null : index);
    } else {
      setActiveRight(activeRight === index ? null : index);
    }
  };

  return (
    <section className="faqs-section pt-120 pb-120">
      <div className="container">
        <div className="row g-4">
          {/* Left Accordion */}
          <div className="col-lg-6">
            <div className="accordion-style1">
              <ul className="accordion-box denge-fade">
                {faqs.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block ${
                      activeLeft === index ? "active-block" : ""
                    }`}
                  >
                    <div
                      className={`acc-btn ${
                        activeLeft === index ? "active" : ""
                      }`}
                      onClick={() =>
                        toggleAccordion(index, "left")
                      }
                      style={{ cursor: "pointer" }}
                    >
                      {faq.question}
                      <div className="icon fal fa-plus"></div>
                    </div>

                    <div
                      className={`acc-content ${
                        activeLeft === index
                          ? "current"
                          : ""
                      }`}
                      style={{
                        display:
                          activeLeft === index
                            ? "block"
                            : "none",
                      }}
                    >
                      <div className="content">
                        <div className="text">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="col-lg-6">
            <div className="accordion-style2">
              <ul className="accordion-box denge-fade">
                {faqs.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block ${
                      activeRight === index
                        ? "active-block"
                        : ""
                    }`}
                  >
                    <div
                      className={`acc-btn ${
                        activeRight === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        toggleAccordion(index, "right")
                      }
                      style={{ cursor: "pointer" }}
                    >
                      {faq.question}
                      <div className="icon fal fa-plus"></div>
                    </div>

                    <div
                      className={`acc-content ${
                        activeRight === index
                          ? "current"
                          : ""
                      }`}
                      style={{
                        display:
                          activeRight === index
                            ? "block"
                            : "none",
                      }}
                    >
                      <div className="content">
                        <div className="text">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}