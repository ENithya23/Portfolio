import React from "react";
import "./Internships.css";
import backendImg from "../images/Backendintern.png";
import uiuxImg from "../images/uiux.png";
import blockchainImg from "../images/Blockchain.png";

function Internships() {
  const internships = [
    {
      title: "Backend Developer Intern",
      company: "Soft Suave Technologies",
      duration: "March 2025 - August 2025",
      description: [
        "Worked on real-time projects using .NET technologies to develop and maintain scalable web applications.",
        "Developed and consumed APIs, tested endpoints with Postman, and documented them using Swagger.",
        "Implemented authorization mechanisms to ensure secure access to application resources.",
        "Managed PostgreSQL databases, writing complex queries and optimizing data operations.",
        "Collaborated in an agile environment, tracking tasks using Jira tickets.",
        "Used Bitbucket for version control and code reviews; contributed to GitHub repositories for real-time project development.",
        "Gained practical experience in backend development, API integration, secure authorization, database management, and collaborative software workflows."
      ],
      image: backendImg,
    },
    {
      title: "UI/UX Designer Intern",
      company: "Internshala",
      duration: "Jan 2024 - March 2024",
      description: [
        "Designed intuitive user interfaces using Figma.",
        "Improved user satisfaction through usability testing and wireframe optimization."
      ],
      image: uiuxImg,
    },
    {
      title: "Blockchain Intern",
      company: "Vlinder Labs Pvt.Limited",
      duration: "Dec 2023 - May 2024",
      description: [
        "Worked on real-time blockchain projects focusing on decentralized applications.",
        "Developed a Document Verification System to authenticate university and college certificates using blockchain technology.",
        "Learned and implemented smart contracts for secure and transparent document validation.",
        "Gained hands-on experience with blockchain fundamentals, distributed ledger technology, and IPFS integration for secure file storage.",
        "Collaborated in a team environment, tracking tasks using Jira tickets and maintaining code via GitHub repositories.",
        "Strengthened skills in blockchain development, smart contract programming, decentralized applications, and collaborative project workflows."
      ],
      image: blockchainImg,
    },
  ];

  return (
    <section className="internships" id="internships">
      <h2>Internship Experience</h2>
      <div className="internship-list">
        {internships.map(({ title, company, duration, description, image }, index) => (
          <div
            className={`internship-card ${index % 2 === 0 ? "left" : "right"}`}
            key={index}
          >
            <div className="internship-image">
              <img src={image} alt={title} />
            </div>
            <div className="internship-text">
              <h3>{title}</h3>
              <h4>{company}</h4>
              <p><b>Duration:</b> {duration}</p>
              <p>
                {description.map((line, idx) => (
                  <span key={idx}>{line}<br/></span>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Internships;
