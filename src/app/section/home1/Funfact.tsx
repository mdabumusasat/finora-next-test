"use client";

import React from "react";
import CounterUp from "../../components/elements/CounterUp";

const counters = [
  { value: 2.5 }, 
  { value: 98 }, 
  { value: 150 }, 
  { value: 4.5 }, 
];

export default function FunfactSection() {
  return (
    <section className="funfact-section pt-0">
      <div className="container">
        <div className="funfact-outer">
          {/* Verified Users */}
          <div className="funfact-block">
            <div className="inner-block">
              <div className="icon">
                <img
                  src="/assets/images/icons/funfact1-1.png"
                  alt="Verified Users"
                />
              </div>
              <div className="count-box">
                  <CounterUp end={counters[0].value} />
                M+
              </div>
              <div className="h5 title">Verified Users</div>
            </div>
          </div>

          {/* Customer Retention Rate */}
          <div className="funfact-block">
            <div className="inner-block">
              <div className="icon">
                <img
                  src="/assets/images/icons/funfact1-2.png"
                  alt="Customer Retention Rate"
                />
              </div>
              <div className="count-box">
                  <CounterUp end={counters[1].value} />
                %
              </div>
              <div className="h5 title">Customer Retention Rate</div>
            </div>
          </div>

          {/* Countries Supported */}
          <div className="funfact-block">
            <div className="inner-block">
              <div className="icon">
                <img
                  src="/assets/images/icons/funfact1-3.png"
                  alt="Countries Supported"
                />
              </div>
              <div className="count-box">
                  <CounterUp end={counters[2].value} />
                +
              </div>
              <div className="h5 title">Countries Supported</div>
            </div>
          </div>

          {/* Customer Rating */}
          <div className="funfact-block">
            <div className="inner-block">
              <div className="icon">
                <img
                  src="/assets/images/icons/funfact1-4.png"
                  alt="Customer Rating"
                />
              </div>
              <div className="count-box">
                  <CounterUp end={counters[3].value} />
                /5
              </div>
              <div className="h5 title">Customer Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}