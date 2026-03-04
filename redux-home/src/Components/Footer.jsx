import React from "react";

function Footer() {
  return (
    <>
      <footer>

        {/* MAIN FOOTER */}
 <footer className="footer">

  {/* Curved Divider */}
  <div className="footer-curve"></div>

  

  {/* Main Footer */}
  <div className="footer-container">

    <div className="footer-grid">
     <div>
        <h3 className="footer-logo">Flowtica</h3>
        <p className="footer-desc">
          Smart automation tools built for modern teams.
        </p>
      </div>
       

      <div>
        <h4>Company</h4>
        <a href="#">About</a>
        <a href="#">Careers</a>
        <a href="#">Blog</a>
      </div>

      <div>
        <h4>Product</h4>
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">Integrations</a>
      </div>

      <div>
        <h4>Support</h4>
        <a href="#">Help Center</a>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
      </div>

    </div>
       
    <div className="footer-bottom">
  <div className="footer-bottom-content">
    
    <p>© 2026 Flowtica Pvt Ltd. All rights reserved.</p>

    <div className="social-icons">
       {/* Big Background Name */}
        <div className="footer-bg-text">
          Flowtica
        </div>
      {/* Instagram */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
      >
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/042/127/159/small_2x/instagram-logo-with-thick-circle-border-free-png.png"
          alt="Instagram"
        />
      </a>

      {/* Facebook */}
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noreferrer"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
          alt="Facebook"
        />
      </a>
     
    </div>
  </div>g
</div>

  </div>
</footer>
      </footer>

      {/* CSS Inside Same File */}
      <style>{`

        
/* Curved Top Divider */
.footer-curve {
  position: absolute;
  top: -100px;
  left: 0;
  width: 100%;
  height: 150px;
  background: #f8fafc;
  border-bottom-left-radius: 50% 100%;
  border-bottom-right-radius: 50% 100%;
}





/* Animated Glow Background */
.footer-cta::before {
  content: "";
  position: absolute;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(124,58,237,0.4), transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: glowMove 8s infinite alternate ease-in-out;
  z-index: 0;
}

@keyframes glowMove {
  0% { transform: translate(-50%, -50%) scale(1); }
  100% { transform: translate(-50%, -50%) scale(1.2); }
}

.footer-cta h2 {
  position: relative;
  font-size: 52px;
  font-weight: 800;
  margin-bottom: 20px;
  z-index: 2;
}

.footer-cta span {
  background: linear-gradient(90deg, #7c3aed, #a855f7);
  background-clip: border-box;
  -webkit-background-clip: text;
  color: transparent;
}

.footer-cta p {
  position: relative;
  font-size: 18px;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto 40px;
  z-index: 2;
}

/* Buttons */
.footer-buttons {
  position: relative;
  display: flex;
  justify-content: center;
  gap: 20px;
  z-index: 2;
}

.btn-primary {
  padding: 14px 32px;
  border-radius: 50px;
  border: none;
  font-weight: 600;
  color: white;
  background: linear-gradient(90deg, #7c3aed, #a855f7);
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(124,58,237,0.4);
  transition: 0.3s;
}

.btn-primary:hover {
  transform: translateY(-4px);
}

.btn-secondary {
  padding: 14px 32px;
  border-radius: 50px;
  font-weight: 600;
  background: white;
  border: 1px solid #e5e7eb;
  cursor: pointer;
}

/* Main Footer */
.footer-container {
  max-width: 1200px;
  margin: auto;
  padding: 80px 20px 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 60px;
  margin-bottom: 60px;
}

.footer-logo {
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(90deg, #7c3aed, #a855f7);
  background-clip: border-box;
  -webkit-background-clip: text;
  color: transparent;
}

.footer-grid h4 {
  color: white;
  margin-bottom: 20px;
}

.footer-grid a {
  display: block;
  text-decoration: none;
  color: #94a3b8;
  margin-bottom: 12px;
  transition: 0.3s;
}

.footer-grid a:hover {
  color: #a855f7;
}

/* Social Icons */
.social-icons {
  display: flex;
  gap: 18px;
}

.social-icons a {
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1e293b;
  border-radius: 12px; /* soft box shape */
  transition: 0.3s ease;
  overflow: hidden;
}
/* Big Faded Background Text */
.footer-bg-text {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 220px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.03);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}

/* Bottom Line */
.footer-bottom {
  text-align: center;
  margin-top: 60px;
  opacity: 0.6;
  position: relative;
  z-index: 2;
}
.social-icons img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.social-icons a:hover {
  background: linear-gradient(90deg, #7c3aed, #a855f7);
  transform: translateY(-4px);
}
        

      `}</style>
    </>
  );
}

export default Footer;