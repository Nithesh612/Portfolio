"use client";
import React from "react";
import Link from "next/link";

export default function Works() {
  return (
    <section id="works" className="portfolio-three-area py-120 position-relative z-1">
      <div className="portfolio-three-shape position-absolute top-0 z-n1" aria-hidden="true">
        <span
          className="portfolio-three-shape-title"
          style={{
            fontFamily: 'var(--heading-font, "Phudu", sans-serif)',
            color: "hsl(var(--heading-color, 208 76% 3%))",
            fontWeight: 700,
            lineHeight: 1.2,
            margin: 0,
            display: "block",
            userSelect: "none",
          }}
        >
          works
        </span>
      </div>
      <div className="container tw-container-1800-px">
        <div className="row">
          <div className="col-xl-12">
            <div className="portfolio-three-wrapper d-flex justify-content-between flex-wrap align-items-start position-relative z-1">
              <div className="portfolio-three-item tw-rounded-lg tw-mb-705 portfolio-wrapper">
                <div className="portfolio-three-wrap d-flex justify-content-between flex-wrap row-gap-2">
                  <div className="tw-mb-6">
                    <div>
                      <h2 className="tw-text-605 fw-medium tw-mb-4">
                        <a
                          className="hover-text-main-two-600"
                          href="https://nexio-hub.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Nexio Hub — AI &amp; Creative Assets
                        </a>
                      </h2>
                      <p className="tw-text-gray-400 tw-mb-4" style={{ maxWidth: '600px', whiteSpace: 'normal', wordWrap: 'break-word' }}>
                        The central bookmarks, AI tools, and creative assets hub for modern creators, designers, and developers.
                      </p>
                    </div>
                    <div className="portfolio-three-list portfolio-list">
                      <ul className="d-flex tw-gap-205 flex-wrap">
                        <li>
                          <Link
                            className="text-uppercase text-heading fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-white tw-transition-3"
                            href="/Project/nexio-hub"
                          >
                            Next.js / React / Node.js
                          </Link>
                        </li>
                        <li>
                          <Link
                            className="text-uppercase text-heading fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-white tw-transition-3"
                            href="/Project/nexio-hub"
                          >
                            FULL STACK &amp; AI
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <div className="portfolio-three-button">
                      <a
                        className="portfolio-three-btn tw-w-8 tw-h-8 lh-1 d-inline-flex justify-content-center align-items-center text-heading rounded-circle hover-bg-main-two-600 hover-text-white"
                        href="https://nexio-hub.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="ph ph-arrow-up-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div
                  className="portfolio-thumb not-hide-cursor fw-bold mb-0 tw-rounded-lg"
                  data-cursor="View"
                >
                  <a
                    className="d-block cursor-hide tw-rounded-lg"
                    href="https://nexio-hub.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className="w-100 tw-rounded-lg"
                      src="/assets/thumbs/nexio-desktop.png"
                      alt="Nexio Hub Desktop"
                    />
                  </a>
                </div>
              </div>
              <div className="portfolio-three-item tw-rounded-lg tw-mb-705 portfolio-wrapper">
                <div className="portfolio-three-wrap d-flex justify-content-between flex-wrap row-gap-2">
                  <div className="tw-mb-6">
                    <div >
                      <h2 className="tw-text-605 fw-medium tw-mb-4">
                        <a
                          className="hover-text-main-two-600"
                          href="https://rag-42e0.onrender.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          F.R.I.D.A.Y — RAG AI Document Assistant
                        </a>
                      </h2>
                      <p className="tw-text-gray-400 tw-mb-4" style={{ maxWidth: '600px', whiteSpace: 'normal', wordWrap: 'break-word' }}>
                        Multi-mode Retrieval-Augmented Generation (RAG) assistant for uploading and chatting with PDF, DOCX, XLSX, and CSV documents using ChromaDB and Gemini.
                      </p>
                    </div>
                    <div className="portfolio-three-list portfolio-list">
                      <ul className="d-flex tw-gap-205 flex-wrap">
                        <li>
                          <Link
                            className="text-uppercase text-heading fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-white tw-transition-3"
                            href="/Project/friday-rag"
                          >
                            Python / FastAPI / LangChain
                          </Link>
                        </li>
                        <li>
                          <Link
                            className="text-uppercase text-heading fw-medium position-relative z-1 hover-bg-main-two-600 hover-border-main-two-600 hover-text-white tw-transition-3"
                            href="/Project/friday-rag"
                          >
                            AI &amp; RAG
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <div className="portfolio-three-button">
                      <a
                        className="portfolio-three-btn tw-w-8 tw-h-8 lh-1 d-inline-flex justify-content-center align-items-center text-heading rounded-circle hover-bg-main-two-600 hover-text-white"
                        href="https://rag-42e0.onrender.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="ph ph-arrow-up-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div
                  className="portfolio-thumb not-hide-cursor fw-bold mb-0 tw-rounded-lg"
                  data-cursor="View"
                >
                  <Link
                    className="d-block cursor-hide tw-rounded-lg"
                    href="/Project/friday-rag"
                  >
                    <img
                      className="w-100 tw-rounded-lg"
                      src="/assets/thumbs/friday-desktop.png"
                      alt="F.R.I.D.A.Y RAG AI Assistant"
                    />
                  </Link>
                </div>
              </div>
              <div className="about-three-counter portfolio-three-counter d-inline-block position-absolute bottom-0 start-0">
                <div className="tw-hover-btn-wrapper d-inline-block">
                  <Link
                    className="tw-btn-circle tw-hover-btn-item tw-hover-btn tw-w-160-px tw-h-160-px lh-1 d-inline-flex justify-content-center align-items-center rounded-circle position-relative overflow-hidden"
                    href="/Project"
                  >
                    <span className="d-flex flex-column justify-content-center">
                      <span className="text-heading fw-bold tw-transition-3 tw-text-2xl fw-semibold">
                        Discover <br />
                        Our Projects <i className="ph ph-arrow-up-right"></i>
                      </span>
                    </span>
                    <i className="tw-btn-circle-dot bg-main-two-600"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
