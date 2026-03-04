import React, { useEffect, useRef } from "react";

export default function Resources({ open, setOpen }) {
  const menuRef = useRef();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setOpen]);

  if (!open) return null;

  return (
    <>
      <style>{`
        .mega-menu {
          position: absolute;
          top: 80px;
          left: 50%;
          transform: translateX(-50%);
          width: 95%;
          max-width: 1150px;
          background: white;
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 40px 80px rgba(0,0,0,0.15);
          animation: slideDown 0.3s ease forwards;
          z-index: 999;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        .mega-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 30px;
        }

        /* BLOG CARD */
        .blog-card {
          background: #f8f9fc;
          border-radius: 18px;
          overflow: hidden;
          transition: 0.3s ease;
          cursor: pointer;
        }

        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .blog-card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .blog-content {
          padding: 20px;
        }

        .blog-content h3 {
          margin-bottom: 8px;
        }

        .blog-content p {
          font-size: 14px;
          color: #555;
        }

        /* LINKS */
        .menu-links {
          display: flex;
          flex-direction: column;
          gap: 20px;
          font-weight: 500;
        }

        .menu-links div {
          cursor: pointer;
          transition: 0.2s;
        }

        .menu-links div:hover {
          color: #7c3aed;
          transform: translateX(5px);
        }

        /* AFFILIATE CARD */
        .affiliate-card {
          background: linear-gradient(135deg, #7c3aed, #4f46e5);
          color: white;
          padding: 25px;
          border-radius: 20px;
        }

        .affiliate-card img {
          width: 100%;
          border-radius: 12px;
          margin-top: 15px;
        }

        @media (max-width: 900px) {
          .mega-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="mega-menu" ref={menuRef}>
        <div className="mega-grid">

          {/* LEFT BLOG */}
          <div className="blog-card">
            <img
              src="https://img.freepik.com/premium-photo/attractive-woman-with-laptop-banner_700248-5628.jpg"
              alt="Blog"
            />
            <div className="blog-content">
              <h3>$900 Million Exit</h3>
              <p>
                What creators can learn about building real digital
                businesses.
              </p>
            </div>
          </div>

          {/* MIDDLE LINKS */}
          <div className="menu-links">
            <div>📘 Blogs</div>
            <div>🎧 Help Center</div>
            <div>📚 Creator Guides</div>
            <div>🚀 Growth Strategies</div>
          </div>

          {/* RIGHT AFFILIATE */}
          <div className="affiliate-card">
            <h3>Let’s Grow Together</h3>
            <p>Join our affiliate program and earn with Flowtica.</p>
            <img
              src="https://static.vecteezy.com/system/resources/previews/023/373/742/large_2x/cheerful-business-lady-working-on-laptop-in-office-asian-happy-beautiful-businesswoman-in-formal-suit-work-in-workplace-attractive-female-employee-office-worker-smile-photo.jpg"
              alt="Affiliate"
            />
          </div>

        </div>
      </div>
    </>
  );
}