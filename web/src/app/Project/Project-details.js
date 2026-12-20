"use client";
import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

const projectData = {
    "nexio-hub": {
        id: "nexio-hub",
        title: "Nexio Hub",
        category: "Full Stack & Creative Tools",
        tagline: "The central bookmarks, AI tools, and creative assets hub for modern creators and designers.",
        logo: "N",
        banner: "/assets/thumbs/nexio-desktop.png",
        gallery: [
            "/assets/thumbs/nexio-desktop.png",
            "/assets/thumbs/nexio-tablet.png",
            "/assets/thumbs/nexio-laptop.png"
        ],
        preview: "https://nexio-hub.vercel.app/",
        github: "https://github.com/Nithesh612/Nexio",
        role: "Full Stack Developer",
        timeline: "2025 - 2026",
        deployment: "Vercel Platform",
        status: "🟢 Live in Production",
        overview: "Nexio Hub is a centralized platform curating the best AI tools, design inspirations, and creative resources. Built with modern web architecture to help creators, designers, and developers discover and organize top-tier productivity tools effortlessly.",
        challenge: "Creators and designers constantly struggle with fragmented bookmarks, scattered AI tools, and lost inspiration links across multiple browser tabs and platforms.",
        solution: "Built a sleek, high-performance central asset directory that categorizes AI tools, design systems, and creative inspiration into a clean, searchable dashboard.",
        features: [
            {
                title: "Curated AI & Design Directory",
                desc: "Handpicked collection of top-tier AI utilities, photo/video editing tools, and web design inspirations."
            },
            {
                title: "Real-Time Categorization & Search",
                desc: "Instant filtering across categories, tags, and tools to find what you need in seconds."
            },
            {
                title: "Robust Full-Stack Architecture",
                desc: "Powered by Next.js, Node.js API, and MongoDB backend persistence deployed on Vercel."
            },
            {
                title: "Modern Responsive UI",
                desc: "Fluid dark mode interface with micro-interactions, responsive grids, and fast load times."
            }
        ],
        stack: [
            { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", color: "#FFFFFF" },
            { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
            { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#06B6D4" },
            { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", color: "#339933" },
            { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248", color: "#47A248" },
            { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/FFFFFF", color: "#FFFFFF" }
        ],
        nextProject: {
            id: "friday-rag",
            title: "F.R.I.D.A.Y"
        }
    },
    "friday-rag": {
        id: "friday-rag",
        title: "F.R.I.D.A.Y",
        category: "AI & RAG",
        tagline: "A multi-mode Retrieval-Augmented Generation (RAG) assistant for chatting with PDF, DOCX, XLSX, and CSV documents.",
        logo: "F",
        banner: "/assets/thumbs/friday-desktop.png",
        gallery: [
            "/assets/thumbs/friday-desktop.png",
            "/assets/thumbs/friday-tablet.png",
            "/assets/thumbs/friday-laptop.png"
        ],
        preview: "https://rag-42e0.onrender.com/",
        github: "https://github.com/Nithesh612/RAG",
        role: "Python & AI Developer",
        timeline: "2026",
        deployment: "Render Platform",
        status: "🟢 Live in Production",
        overview: "F.R.I.D.A.Y is a full-stack Retrieval-Augmented Generation (RAG) assistant built with FastAPI, LangChain, ChromaDB, and Google Gemini. It lets users upload structured and unstructured documents (PDF, DOCX, XLSX, CSV) and ask natural-language questions backed by semantic vector search and conversation memory.",
        challenge: "Standard LLM chat interfaces hallucinate or lack context when answering questions over private reports, spreadsheets, and technical specs, and handling multiple file formats cleanly in a lightweight web app adds ingestion complexity.",
        solution: "Built a FastAPI backend exposing /upload, /ask, and /health endpoints powered by LangChain document loaders, Gemini embeddings (gemini-embedding-001), and a persistent ChromaDB vector store, paired with a dark minimalist chat UI supporting selectable reasoning modes and automatic model fallback.",
        features: [
            {
                title: "Multi-Format Document Ingestion",
                desc: "Supports uploading .pdf, .docx, .xlsx, and .csv files directly from the chat composer via base64 encoding, parsed with pypdf, docx2txt, pandas, and openpyxl."
            },
            {
                title: "Semantic Vector Retrieval (ChromaDB)",
                desc: "Embeds document chunks using Google's gemini-embedding-001 model and stores them in a persistent ChromaDB collection for fast top-K similarity search."
            },
            {
                title: "Multi-Mode & Multi-Model Switching",
                desc: "Switch between Auto (concise), Research (searches every source first), and Reason (deeper analysis) modes alongside selectable Gemini models with automatic fallback."
            },
            {
                title: "Minimalist Dark Chat UI & FastAPI API",
                desc: "Clean zinc-dark interface with rolling conversation history, character counter, keyboard shortcuts, and documented OpenAPI endpoints hosted on Render."
            }
        ],
        stack: [
            { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", color: "#3776AB" },
            { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688", color: "#009688" },
            { name: "LangChain", icon: "https://cdn.simpleicons.org/langchain/FFFFFF", color: "#FFFFFF" },
            { name: "Google Gemini", icon: "https://cdn.simpleicons.org/googlegemini/8E75B2", color: "#8E75B2" },
            { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/FFFFFF", color: "#FFFFFF" },
            { name: "Render", icon: "https://cdn.simpleicons.org/render/FFFFFF", color: "#FFFFFF" }
        ],
        nextProject: {
            id: "nexio-hub",
            title: "Nexio Hub"
        }
    }
};

const slugAliases = {
    "thunder": "nexio-hub",
    "thunder-e-commerce": "nexio-hub",
    "thunder-ecommerce": "nexio-hub",
    "thunder e-commerce": "nexio-hub",
    "e-commerce-clone": "nexio-hub",
    "ecommerce-clone": "nexio-hub",
    "bookshelf": "nexio-hub",
    "bookshelf-management-system": "nexio-hub",
    "book-management-system": "nexio-hub",
    "nexio": "nexio-hub",
    "nexio-hub": "nexio-hub",
    "nexiohub": "nexio-hub",
    "flowai": "nexio-hub",
    "flowai-hub": "nexio-hub",
    "friday": "friday-rag",
    "friday-rag": "friday-rag",
    "f-r-i-d-a-y": "friday-rag",
    "rag": "friday-rag",
    "rag-assistant": "friday-rag",
};

function ProjectDetailContent({ slug }) {
    const searchParams = useSearchParams();
    const rawParam = slug || searchParams.get("project");
    const normalizedKey = rawParam ? decodeURIComponent(rawParam).toLowerCase().trim() : "";
    const matchedId = slugAliases[normalizedKey] || normalizedKey;

    const project = (matchedId && projectData[matchedId]) ? projectData[matchedId] : projectData["nexio-hub"];
    const [activeImage, setActiveImage] = useState(project.banner);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        let isMounted = true;
        setTimeout(() => {
            if (isMounted) setActiveImage(project.banner);
        }, 0);

        // Unlock scroll and cleanup any previous ScrollSmoother instances from home page
        if (typeof window !== "undefined") {
            if (window.ScrollSmoother) {
                try {
                    const smoother = window.ScrollSmoother.get();
                    if (smoother) smoother.kill();
                } catch (e) {}
            }
            if (window.ScrollTrigger) {
                try {
                    window.ScrollTrigger.refresh();
                } catch (e) {}
            }
            document.body.style.overflow = "auto";
            document.body.style.height = "auto";
            document.documentElement.style.overflow = "auto";
            document.documentElement.style.height = "auto";
        }
        window.scrollTo(0, 0);

        return () => { isMounted = false; };
    }, [project.id, project.banner]);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalHeight > 0) {
                setScrollProgress((window.scrollY / totalHeight) * 100);
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });

        // When user clicks browser back button (←), cleanly return to landing page
        const handlePopState = () => {
            if (typeof window !== "undefined") {
                sessionStorage.setItem("skip_welcome", "true");
                window.location.href = "/";
            }
        };
        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#080808",
                color: "#ffffff",
                fontFamily: "'Inter', sans-serif",
                overflowX: "hidden",
                position: "relative",
            }}
        >
            {/* Top Clean Accent Scroll Progress Bar */}
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    height: "3px",
                    width: `${scrollProgress}%`,
                    background: "#ff5722",
                    zIndex: 9999,
                    transition: "width 0.05s ease-out",
                    pointerEvents: "none",
                }}
            />

            {/* Top Navbar */}
            <header
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 100,
                    backgroundColor: "rgba(10, 10, 10, 0.8)",
                    backdropFilter: "blur(16px)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    padding: "16px 24px",
                }}
            >
                <div
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Link
                        href="/"
                        onClick={(e) => {
                            e.preventDefault();
                            if (typeof window !== "undefined") {
                                sessionStorage.setItem("skip_welcome", "true");
                                window.location.assign("/");
                            }
                        }}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            color: "#ffffff",
                            textDecoration: "none",
                            fontSize: "14px",
                            fontWeight: 600,
                            padding: "8px 16px",
                            borderRadius: "100px",
                            backgroundColor: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.12)";
                            e.currentTarget.style.color = "#ff5722";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                            e.currentTarget.style.color = "#ffffff";
                        }}
                    >
                        <span>←</span> Back to Projects
                    </Link>

                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    color: "#ffffff",
                                    textDecoration: "none",
                                    fontSize: "13px",
                                    fontWeight: 500,
                                    padding: "8px 14px",
                                    borderRadius: "8px",
                                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                                    border: "1px solid rgba(255, 255, 255, 0.1)",
                                    transition: "all 0.2s ease",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)")}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.04)")}
                            >
                                <i className="ph ph-github-logo" style={{ fontSize: "16px" }}></i>
                                <span>GitHub</span>
                            </a>
                        )}

                        {project.preview && (
                            <a
                                href={project.preview}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    color: "#ffffff",
                                    backgroundColor: "#ff5722",
                                    textDecoration: "none",
                                    fontSize: "13px",
                                    fontWeight: 600,
                                    padding: "8px 16px",
                                    borderRadius: "8px",
                                    transition: "all 0.2s ease",
                                    boxShadow: "none",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f4511e")}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ff5722")}
                            >
                                <span>Live Demo</span>
                                <span>↗</span>
                            </a>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 80px 24px" }}>

                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: "40px" }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                        <span
                            style={{
                                display: "inline-block",
                                padding: "6px 14px",
                                borderRadius: "100px",
                                backgroundColor: "rgba(255, 87, 34, 0.12)",
                                border: "1px solid rgba(255, 87, 34, 0.3)",
                                color: "#ff5722",
                                fontSize: "12px",
                                fontWeight: 600,
                                letterSpacing: "0.05em",
                                textTransform: "uppercase",
                            }}
                        >
                            {project.category}
                        </span>
                        <span style={{ color: "#4b5563", fontSize: "14px" }}>•</span>
                        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>{project.status}</span>
                    </div>

                    <h1
                        style={{
                            fontSize: "clamp(36px, 6vw, 64px)",
                            fontWeight: 900,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1,
                            margin: "0 0 20px 0",
                            color: "#ffffff",
                        }}
                    >
                        {project.title}
                    </h1>

                    <p
                        style={{
                            fontSize: "clamp(16px, 2vw, 20px)",
                            lineHeight: 1.6,
                            color: "rgba(255, 255, 255, 0.7)",
                            maxWidth: "850px",
                            margin: 0,
                        }}
                    >
                        {project.tagline}
                    </p>
                </motion.div>

                {/* Project Meta Bar (4 columns) */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: "20px",
                        padding: "24px",
                        borderRadius: "16px",
                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        marginBottom: "48px",
                    }}
                >
                    <div>
                        <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "6px" }}>Role</div>
                        <div style={{ fontSize: "15px", fontWeight: 600, color: "#ffffff" }}>{project.role}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "6px" }}>Timeline</div>
                        <div style={{ fontSize: "15px", fontWeight: 600, color: "#ffffff" }}>{project.timeline}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "6px" }}>Deployment</div>
                        <div style={{ fontSize: "15px", fontWeight: 600, color: "#ffffff" }}>{project.deployment || "Vercel Platform"}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "6px" }}>Source Code</div>
                        <div style={{ fontSize: "15px", fontWeight: 600, color: "#ff5722" }}>
                            <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: "#ff5722", textDecoration: "none" }}>
                                Public GitHub Repo ↗
                            </a>
                        </div>
                    </div>
                </div>

                {/* Big Showcase Image Display */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    style={{
                        position: "relative",
                        width: "100%",
                        borderRadius: "24px",
                        overflow: "hidden",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                        backgroundColor: "#111111",
                        marginBottom: "56px",
                        boxShadow: "0 30px 80px -20px rgba(0, 0, 0, 0.8)",
                    }}
                >
                    <img
                        src={activeImage}
                        alt={project.title}
                        style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                            maxHeight: "650px",
                            objectFit: "cover",
                        }}
                    />

                    {/* Gallery selector if multiple images */}
                    {project.gallery.length > 1 && (
                        <div
                            style={{
                                position: "absolute",
                                bottom: "20px",
                                left: "50%",
                                transform: "translateX(-50%)",
                                display: "flex",
                                gap: "12px",
                                padding: "8px 12px",
                                borderRadius: "100px",
                                backgroundColor: "rgba(0, 0, 0, 0.75)",
                                backdropFilter: "blur(12px)",
                                border: "1px solid rgba(255, 255, 255, 0.15)",
                            }}
                        >
                            {project.gallery.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(img)}
                                    style={{
                                        padding: "6px 14px",
                                        borderRadius: "100px",
                                        border: "none",
                                        backgroundColor: activeImage === img ? "#ff5722" : "transparent",
                                        color: activeImage === img ? "#ffffff" : "rgba(255,255,255,0.7)",
                                        fontSize: "12px",
                                        fontWeight: 600,
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                    }}
                                >
                                    View {idx + 1}
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Content Section: 2 Columns */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px", marginBottom: "64px" }}>

                    {/* Left Column: Overview & Solution */}
                    <div>
                        <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff", marginBottom: "16px" }}>
                            Project Overview
                        </h2>
                        <p style={{ fontSize: "16px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.75)", marginBottom: "32px" }}>
                            {project.overview}
                        </p>

                        <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#ffffff", marginBottom: "12px" }}>
                            The Problem & Challenge
                        </h3>
                        <p style={{ fontSize: "15px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.7)", marginBottom: "32px" }}>
                            {project.challenge}
                        </p>

                        <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#ffffff", marginBottom: "12px" }}>
                            The Solution & Engineering Approach
                        </h3>
                        <p style={{ fontSize: "15px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.7)", margin: 0 }}>
                            {project.solution}
                        </p>
                    </div>

                    {/* Right Column: Key Features & Tech Stack */}
                    <div>
                        <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff", marginBottom: "20px" }}>
                            Key Highlights
                        </h2>

                        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
                            {project.features.map((feat, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        padding: "20px",
                                        borderRadius: "16px",
                                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                                        border: "1px solid rgba(255, 255, 255, 0.06)",
                                        transition: "border-color 0.2s ease",
                                    }}
                                >
                                    <h4 style={{ margin: "0 0 6px 0", fontSize: "16px", fontWeight: 700, color: "#ff5722", display: "flex", alignItems: "center", gap: "8px" }}>
                                        <span>✦</span> {feat.title}
                                    </h4>
                                    <p style={{ margin: 0, fontSize: "14px", color: "rgba(255, 255, 255, 0.65)", lineHeight: "1.5" }}>
                                        {feat.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff", marginBottom: "16px" }}>
                            Tech Stack & Tooling
                        </h2>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                            {project.stack.map((tech, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        padding: "8px 14px",
                                        borderRadius: "100px",
                                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                        fontSize: "13px",
                                        fontWeight: 500,
                                        color: "#ffffff",
                                    }}
                                >
                                    <img src={tech.icon} alt={tech.name} style={{ width: "16px", height: "16px", objectFit: "contain" }} />
                                    <span>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom CTA Box */}
                <div
                    style={{
                        padding: "48px 36px",
                        borderRadius: "24px",
                        background: "linear-gradient(135deg, rgba(255, 87, 34, 0.15) 0%, rgba(10, 10, 10, 0.9) 100%)",
                        border: "1px solid rgba(255, 87, 34, 0.25)",
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "20px",
                        marginBottom: "56px",
                    }}
                >
                    <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 900, color: "#ffffff", margin: 0 }}>
                        Experience {project.title} Live
                    </h2>
                    <p style={{ fontSize: "16px", color: "rgba(255, 255, 255, 0.7)", maxWidth: "600px", margin: 0 }}>
                        Explore the deployed web application live or review the clean open-source code on GitHub.
                    </p>

                    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
                        <a
                            href={project.preview}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "14px 28px",
                                borderRadius: "12px",
                                backgroundColor: "#ff5722",
                                color: "#ffffff",
                                fontSize: "15px",
                                fontWeight: 700,
                                textDecoration: "none",
                                boxShadow: "none",
                                transition: "all 0.2s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f4511e")}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ff5722")}
                        >
                            <span>Launch Live App</span>
                            <span>↗</span>
                        </a>

                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "14px 28px",
                                borderRadius: "12px",
                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                border: "1px solid rgba(255, 255, 255, 0.15)",
                                color: "#ffffff",
                                fontSize: "15px",
                                fontWeight: 600,
                                textDecoration: "none",
                            }}
                        >
                            <i className="ph ph-github-logo" style={{ fontSize: "18px" }}></i>
                            <span>View on GitHub</span>
                        </a>
                    </div>
                </div>

                {/* Next Project Footer Switcher */}
                {project.nextProject && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            paddingTop: "32px",
                            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                            flexWrap: "wrap",
                            gap: "16px",
                        }}
                    >
                        <Link
                            href="/Project"
                            style={{
                                color: "#9ca3af",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: 500,
                            }}
                        >
                            ← Back to All Projects
                        </Link>

                        <Link
                            href={`/Project/${project.nextProject.id}`}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                color: "#ffffff",
                                textDecoration: "none",
                                fontSize: "15px",
                                fontWeight: 700,
                            }}
                        >
                            <span>Next Project: <strong style={{ color: "#ff5722" }}>{project.nextProject.title}</strong></span>
                            <span>→</span>
                        </Link>
                    </div>
                )}

            </main>
        </div>
    );
}

export default function ProjectDetailPage({ slug }) {
    return (
        <Suspense fallback={<div style={{ minHeight: "100vh", backgroundColor: "#080808", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>Loading Project Details...</div>}>
            <ProjectDetailContent slug={slug} />
        </Suspense>
    );
}
