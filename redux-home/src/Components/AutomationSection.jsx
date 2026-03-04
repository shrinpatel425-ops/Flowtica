import React from "react";
import "./auto.css";

function AutoSection() {
  return (
    <section className="auto-section">
      <div className="auto-container">

        <div className="auto-step step1">
          <h3>Select Posts or Reels</h3>
          <p>Pick a post or reel for DM automation.</p>
          <div className="line active"></div>
        </div>

        <div className="auto-step step2">
          <h3>Define Keywords</h3>
          <p>Set up key terms to attract your audience.</p>
          <div className="line active"></div>
        </div>

        <div className="auto-step step3">
          <h3>Automate DMs</h3>
          <p>Schedule personalised DMs with ease.</p>
          <div className="line active short"></div>
        </div>

        <div className="auto-step step4">
          <h3>Wait to go Viral!</h3>
          <p>Let our system grow engagement effortlessly.</p>
          <div className="line active"></div>
        </div>

      </div>

      <div className="auto-image">
        <img 
          src="https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/a3c0db120683609.60b68c4edd4b7.png" 
          alt="Dashboard Preview" 
        />
      </div>

    </section>
  );
}

export default AutoSection;