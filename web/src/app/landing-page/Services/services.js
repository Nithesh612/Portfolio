"use client";
import React from "react";

export default function Services() {
  return (
    <div id="services">
      {/* ======================== Marquee section start =========================== */}
      <div className="marquee tw-pt-17 bg-black">
        <div
          className="marquee_left d-flex align-items-center justify-content-between tw-gap-16 overflow-hidden"
          style={{ whiteSpace: "nowrap" }}
        >
          <div>
            <h2 className="marquee-two-title marquee-three-title text-uppercase text-white">
              Services <span className="text-white">-</span>
            </h2>
          </div>
          <div>
            <h2 className="marquee-two-title marquee-three-title text-uppercase text-stroke">
              Services <span className="text-white">-</span>
            </h2>
          </div>
          <div>
            <h2 className="marquee-two-title marquee-three-title text-uppercase text-white">
              Services <span className="text-white">-</span>
            </h2>
          </div>
          <div>
            <h2 className="marquee-two-title marquee-three-title text-uppercase text-stroke">
              Services <span className="text-white">-</span>
            </h2>
          </div>
          <div>
            <h2 className="marquee-two-title marquee-three-title text-uppercase text-white">
              Services <span className="text-white">-</span>
            </h2>
          </div>
        </div>
      </div>
      {/* ======================== Marquee section end =========================== */}

      <section className="service-three-area bg-black pt-120 tw-pb-15">
        <div className="container tw-container-1800-px">
          <div className="row">
            <div className="col-12">
              <div className="service-three-wrapper">
                <div
                  className="service-three-single"
                  data-aos="fade-right"
                  data-aos-duration="2000"
                  data-aos-delay="200"
                >
                  <div className="service-three-item d-flex justify-content-between align-items-center">
                    <div className="service-three-content d-flex tw-gap-14">
                      <div>
                        <span className="service-three-number text-white tw-text-xl d-inline-flex align-items-center tw-gap-3 lh-1 tw-mt-5 tw-transition-3">
                          01
                          <img
                            className="tw-transition-3"
                            src="/assets/icons/service-three-arrow.svg"
                            alt=""
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <div>
                        <div>
                          <h2 className="service-three-title tw-text-15 text-white tw-mb-4">
                            <a href="#contact">Full Stack Development</a>
                          </h2>
                        </div>
                        <div className="portfolio-list portfolio-two-list">
                          <ul className="d-flex tw-gap-205 flex-wrap">
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Python / FastAPI
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                React / Next.js
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                MySQL &amp; MongoDB
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="service-three-thumb">
                      <a href="#contact">
                        <img
                          src="/assets/thumbs/full-stack.png"
                          alt="Full Stack Development"
                          style={{
                            maxWidth: "552px",
                            width: "100%",
                            aspectRatio: "552 / 236",
                            objectFit: "cover",
                            borderRadius: "9999px",
                          }}
                        />
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="service-three-single ms-auto"
                  data-aos="fade-left"
                  data-aos-duration="2000"
                  data-aos-delay="300"
                >
                  <div className="service-three-item d-flex justify-content-between align-items-center">
                    <div className="service-three-content d-flex tw-gap-14">
                      <div>
                        <span className="service-three-number text-white tw-text-xl d-inline-flex align-items-center tw-gap-3 lh-1 tw-mt-5 tw-transition-3">
                          02
                          <img
                            className="tw-transition-3"
                            src="/assets/icons/service-three-arrow.svg"
                            alt=""
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <div>
                        <div>
                          <h2 className="service-three-title tw-text-15 text-white tw-mb-4">
                            <a href="#contact">AI Automation</a>
                          </h2>
                        </div>
                        <div className="portfolio-list portfolio-two-list">
                          <ul className="d-flex tw-gap-205 flex-wrap">
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                RAG Assistants
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Workflow Agents
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                LLM Integration
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="service-three-thumb">
                      <a href="#contact">
                        <img
                          src="/assets/thumbs/ai-automation.png"
                          alt="AI Automation"
                          style={{
                            maxWidth: "552px",
                            width: "100%",
                            aspectRatio: "552 / 236",
                            objectFit: "cover",
                            objectPosition: "center 46%",
                            borderRadius: "9999px",
                          }}
                        />
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="service-three-single"
                  data-aos="fade-right"
                  data-aos-duration="2000"
                  data-aos-delay="400"
                >
                  <div className="service-three-item d-flex justify-content-between align-items-center">
                    <div className="service-three-content d-flex tw-gap-14">
                      <div>
                        <span className="service-three-number text-white tw-text-xl d-inline-flex align-items-center tw-gap-3 lh-1 tw-mt-5 tw-transition-3">
                          03
                          <img
                            className="tw-transition-3"
                            src="/assets/icons/service-three-arrow.svg"
                            alt=""
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <div>
                        <div>
                          <h2 className="service-three-title tw-text-15 text-white tw-mb-4">
                            <a href="#contact">Video Editing</a>
                          </h2>
                        </div>
                        <div className="portfolio-list portfolio-two-list">
                          <ul className="d-flex tw-gap-205 flex-wrap">
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Video Editing
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Color Grading
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Photo Retouching
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="service-three-thumb">
                      <a href="#contact">
                        <img
                          src="/assets/thumbs/video-editing.png"
                          alt="Video Editing"
                          style={{
                            maxWidth: "552px",
                            width: "100%",
                            aspectRatio: "552 / 236",
                            objectFit: "cover",
                            borderRadius: "9999px",
                          }}
                        />
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="service-three-single ms-auto"
                  data-aos="fade-left"
                  data-aos-duration="2000"
                  data-aos-delay="500"
                >
                  <div className="service-three-item d-flex justify-content-between align-items-center">
                    <div className="service-three-content d-flex tw-gap-14">
                      <div>
                        <span className="service-three-number text-white tw-text-xl d-inline-flex align-items-center tw-gap-3 lh-1 tw-mt-5 tw-transition-3">
                          04
                          <img
                            className="tw-transition-3"
                            src="/assets/icons/service-three-arrow.svg"
                            alt=""
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <div>
                        <div>
                          <h2 className="service-three-title tw-text-15 text-white tw-mb-4">
                            <a href="#contact">Application Design</a>
                          </h2>
                        </div>
                        <div className="portfolio-list portfolio-two-list">
                          <ul className="d-flex tw-gap-205 flex-wrap">
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Creative Direction
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Brand Identity
                              </a>
                            </li>
                            <li>
                              <a
                                className="text-white tw-text-sm fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-heading tw-transition-3"
                                href="#contact"
                              >
                                Graphic Design
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="service-three-thumb">
                      <a href="#contact">
                        <img
                          src="/assets/services/service-three-thumb3.png"
                          alt="Application Design"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .service-three-thumb {
          flex-shrink: 0;
        }
        .service-three-thumb img {
          max-width: 552px;
          height: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
        }
        .service-three-item:hover .service-three-thumb img {
          transform: scale(1.02);
        }
        @media (max-width: 991px) {
          .service-three-item {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 30px;
          }
          .service-three-thumb img {
            max-width: 100%;
          }
          .service-three-single {
            border-radius: 32px !important;
            padding: 32px !important;
            overflow: hidden;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
          }
        }
      `}</style>
    </div>
  );
}
