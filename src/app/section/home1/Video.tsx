"use client";
import React, {useState} from "react";
import ModalVideo from 'react-modal-video';
 


export default function VideoSection() {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
        <section className="video-section">
          <div className="bg-image bg"><img src="/assets/images/background/video1.jpg" alt=""/></div>
          <a onClick={() => setOpen(true)} className="play-now" data-fancybox="gallery" data-caption="">
            <i className="icon fa-solid fa-play"></i>
            <span className="ripple"></span>
          </a>
          <div className="line-box">
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>
        </section>
        <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="Fvae8nxzVz4" onClose={() => setOpen(false)} />
      </>
  );
}