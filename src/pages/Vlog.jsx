import { useState } from "react";

// --- ALL YOUR CONTENT LIVES HERE ---
// Just edit this object later; no need to touch the component below.
const vlogData = {
  introVideo: {
    title: "Introduction",
    description:
      "A short walkthrough of who I am, what I build, and what I'm looking for next.",
    videoUrl: "https://www.youtube.com/embed/obRxIWR69rM?si=0TYrl5rSrKHeWuZd", // e.g. "https://www.youtube.com/embed/VIDEO_ID"
    thumbnail: "", // optional fallback thumbnail image path, shown before video loads
  },
  // Project walkthroughs / demo videos
  projectReviews: [
    {
      id: 1,
      title: "Smart Parking System - Full Walkthrough",
      description:
        "Demo covering Redis slot locking, Razorpay payments, QR-based entry/exit, and real-time updates via WebSocket.",
      videoUrl: "https://youtu.be/obRxIWR69rM?si=0TYrl5rSrKHeWuZd",
      date: "March 2026",
      tags: ["Spring Boot", "React", "Redis", "WebSocket"],
      link: "https://github.com/Tanmay-Kanase/your-repo",
    },
  ],

  // Published research papers
  researchPapers: [
    {
      id: 1,
      journal: "IJIRSEM", // full name can go in description
      title: "Paper Title Goes Here",
      authors: "Tanmay Kanase, Co-Author Name",
      date: "Month Year",
      rating: 5, // out of 5, shown as stars
      description:
        "1-2 line abstract/summary of what the paper covers and its contribution.",
      link: "https://doi.org/...", // paper URL / DOI
      certificateImage: "/publications/ijirsem-certificate.jpg",
    },
  ],
};

const StarRating = ({ rating = 0 }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 rating`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <span
        key={n}
        className="text-sm"
        style={{ color: n <= rating ? "var(--accent)" : "var(--hair-2)" }}
      >
        ★
      </span>
    ))}
  </div>
);

const SectionHeader = ({ children }) => (
  <div className="border-b border-hair py-6">
    <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted text-muted-2">
      {children}
    </span>
  </div>
);

const Vlog = () => {
  const [activeCertificate, setActiveCertificate] = useState(null); // { url, title }

  const hasProjectReviews = vlogData.projectReviews.length > 0;
  const hasPapers = vlogData.researchPapers.length > 0;

  return (
    <main>
      {/* 1. HERO */}
      <section style={{ padding: "80px 0px 64px" }}>
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted text-muted-2">
            Vlog & Publications
          </span>
          <h1
            className="font-medium max-w-[720px] text-accent"
            style={{
              margin: "24px 0px 24px",
              fontSize: "clamp(32px, 5vw, 60px)",
              letterSpacing: "-0.035em",
              lineHeight: "1",
            }}
          >
            Videos, Project Reviews & Research
          </h1>
          <p
            className="m-0 text-muted max-w-[620px]"
            style={{ fontSize: "clamp(16px, 1.8vw, 20px)", lineHeight: "1.6" }}
          >
            An introduction to who I am, walkthroughs of the projects I've
            built, and the research papers I've published along the way.
          </p>
        </div>
      </section>

      {/* 2. INTRO VIDEO */}
      <section className="pb-16 bg-bg">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="border-t border-hair">
            <SectionHeader>Introduction</SectionHeader>
            <div className="py-8">
              {vlogData.introVideo.videoUrl ? (
                <div className="max-w-3xl">
                  <div
                    className="relative w-full border border-hair-2 rounded-sm overflow-hidden bg-bg"
                    style={{ paddingTop: "56.25%" }}
                  >
                    <iframe
                      src={vlogData.introVideo.videoUrl}
                      title={vlogData.introVideo.title}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div
                    className="font-medium tracking-[-0.015em] mt-4 mb-1"
                    style={{ fontSize: "clamp(15px, 1.6vw, 18px)" }}
                  >
                    {vlogData.introVideo.title}
                  </div>
                  <div className="text-sm text-muted leading-[1.5] max-w-[620px]">
                    {vlogData.introVideo.description}
                  </div>
                </div>
              ) : (
                <div className="text-sm text-muted italic">
                  Intro video coming soon.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROJECT REVIEWS */}
      <section className="pb-16 bg-bg">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="border-t border-hair">
            <SectionHeader>Project Reviews</SectionHeader>

            {!hasProjectReviews && (
              <div className="py-8 text-sm text-muted italic">
                Project review videos coming soon.
              </div>
            )}

            {vlogData.projectReviews.map((review) => (
              <div key={review.id} className="border-b border-hair py-6">
                <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted text-muted-2">
                  {review.date}
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 items-start">
                  <div
                    className="relative w-full border border-hair-2 rounded-sm overflow-hidden bg-bg"
                    style={{ paddingTop: "56.25%" }}
                  >
                    <iframe
                      src={review.videoUrl}
                      title={review.title}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  <div>
                    <div
                      className="font-medium tracking-[-0.015em] mb-1"
                      style={{ fontSize: "clamp(15px, 1.6vw, 18px)" }}
                    >
                      {review.title}
                    </div>
                    <div className="text-sm text-muted leading-[1.5] mb-3">
                      {review.description}
                    </div>
                    {review.tags && review.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {review.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 text-[10px] font-mono tracking-wide uppercase border rounded-md"
                            style={{
                              color: "var(--accent)",
                              borderColor: "var(--accent)",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {review.link && (
                      <a
                        href={review.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm border border-hair px-3 py-2"
                      >
                        View Project ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RESEARCH PAPERS */}
      <section className="pb-24 bg-bg">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="border-t border-hair">
            <SectionHeader>Research Papers</SectionHeader>

            {!hasPapers && (
              <div className="py-8 text-sm text-muted italic">
                Published papers will appear here.
              </div>
            )}

            {vlogData.researchPapers.map((paper) => (
              <div key={paper.id} className="border-b border-hair py-6">
                <div className="flex justify-between gap-4 items-center mb-3 flex-wrap">
                  <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted text-muted-2">
                    {paper.date}
                  </span>
                  <StarRating rating={paper.rating} />
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-1 min-w-0">
                    <span
                      className="font-mono text-[11px] tracking-[0.08em] uppercase"
                      style={{ color: "var(--accent)" }}
                    >
                      {paper.journal}
                    </span>
                    <div
                      className="font-medium tracking-[-0.015em] mt-1 mb-1"
                      style={{ fontSize: "clamp(15px, 1.6vw, 18px)" }}
                    >
                      {paper.title}
                    </div>
                    <div className="text-sm text-muted mb-2">
                      {paper.authors}
                    </div>
                    <div className="text-sm text-muted leading-[1.5] mb-3">
                      {paper.description}
                    </div>
                    {paper.link && (
                      <a
                        href={paper.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm border border-hair px-3 py-2"
                      >
                        Read Paper ↗
                      </a>
                    )}
                  </div>

                  {paper.certificateImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCertificate({
                          url: paper.certificateImage,
                          title: paper.title,
                        })
                      }
                      className="shrink-0 self-start"
                    >
                      <img
                        src={paper.certificateImage}
                        alt={`${paper.title} Certificate`}
                        className="w-40 md:w-48 h-auto shadow-2xl rounded-sm object-cover border border-hair-2 bg-bg cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p
            className="text-muted max-w-[520px]"
            style={{ marginTop: "40px", fontSize: "15px", lineHeight: "1.6" }}
          >
            Sharing what I build and what I learn — through video walkthroughs
            and published research.
          </p>
        </div>
      </section>

      {/* Fullscreen certificate modal */}
      {activeCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setActiveCertificate(null)}
        >
          <button
            type="button"
            onClick={() => setActiveCertificate(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white text-2xl leading-none w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-white/10"
            aria-label="Close"
          >
            ×
          </button>
          <img
            src={activeCertificate.url}
            alt={`${activeCertificate.title} - full view`}
            className="max-w-full max-h-full object-contain rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
};

export default Vlog;
