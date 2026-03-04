import React, { useState } from "react";
import "./users.css";

function UsersSection() {

  const profiles = [
    {
      username: "fizaakazim",
      followers: "49.5K followers",
      image: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      username: "anantladha",
      followers: "120K followers",
      image: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      username: "harsharma",
      followers: "88K followers",
      image: "https://randomuser.me/api/portraits/men/22.jpg"
    }
  ];

  const [current, setCurrent] = useState(0);

  const nextProfile = () => {
    setCurrent((prev) => (prev + 1) % profiles.length);
  };

  return (
    <section className="floating-section">

      
      <img src="https://randomuser.me/api/portraits/men/32.jpg" className="float-img img1" alt="" />
      <img src="https://randomuser.me/api/portraits/women/44.jpg" className="float-img img2" alt="" />
      <img src="https://randomuser.me/api/portraits/men/76.jpg" className="float-img img3" alt="" />
      <img src="https://randomuser.me/api/portraits/women/65.jpg" className="float-img img4" alt="" />
      <img src="https://randomuser.me/api/portraits/men/22.jpg" className="float-img img5" alt="" />
      <img src="https://randomuser.me/api/portraits/women/12.jpg" className="float-img img6" alt="" />

      <div className="floating-content">

        <div className=" top-badge">
            Loved by users worldwide
            </div>

        <h1>
          Used by 60K+ <br />
          <span>creators & brands</span>
        </h1>

        
        <div className="insta-card">
          <img
            src={profiles[current].image}
            alt="profile"
            className="profile-img"
          />
          <h3>@{profiles[current].username}</h3>
          <p>{profiles[current].followers}</p>

          <div className="insta-buttons">
            <button className="follow-btn">Follow</button>
            <button className="next-btn" onClick={nextProfile}>
              Next
            </button>
          </div>
        </div>

      </div>

    </section>
  );
}

export default UsersSection;