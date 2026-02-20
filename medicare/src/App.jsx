import React from "react";
import "./App.css";

const hospitals = [
  {
    name: "Sunrise Healthcare",
    location: "West Side, Los Angeles",
    rating: 4.9,
    reviews: 3100,
    specialties: ["Orthopedics", "Pulmonology", "Gastroenterology"],
    doctors: 150,
    beds: 580,
  },
  {
    name: "City General Hospital",
    location: "Downtown, New York",
    rating: 4.8,
    reviews: 2340,
    specialties: ["Cardiology", "Neurology", "Orthopedics"],
    doctors: 120,
    beds: 450,
  },
  {
    name: "Apollo Wellness Center",
    location: "Bay Area, San Francisco",
    rating: 4.7,
    reviews: 2100,
    specialties: ["Cardiology", "Oncology", "Neurology"],
    doctors: 110,
    beds: 400,
  },
];

export default function App() {
  return (
    <div className="page">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          💚 <span>MediCareHub</span>
        </div>
        <div className="nav-links">
          <a className="active">Home</a>
          <a>Hospitals</a>
          <a>Dashboard</a>
          <a>Doctor Signup</a>
        </div>
      </nav>

      {/* SECTION */}
      <div className="container">
        <div className="section-header">
          <div>
            <h1>Top Rated Hospitals</h1>
            <p>Highest rated facilities based on patient reviews</p>
          </div>
          <span className="view-all">View All →</span>
        </div>

        <div className="grid">
          {hospitals.map((hospital, index) => (
            <div className="card" key={index}>
              <div className="card-top">
                <div className="letter">
                  {hospital.name.charAt(0)}
                </div>

                <div className="rating-badge">
                  ⭐ {hospital.rating} ({hospital.reviews})
                </div>
              </div>

              <div className="card-body">
                <h3>{hospital.name}</h3>
                <p className="location">📍 {hospital.location}</p>

                <div className="tags">
                  {hospital.specialties.map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                  <span className="tag more">+1</span>
                </div>

                <div className="bottom">
                  <span>👥 {hospital.doctors} Doctors</span>
                  <span>🛏 {hospital.beds} Beds</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}