import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "AI Chatbot",
      description: "Fullstack AI Chatbot built with Node.js and React.",
      link: "https://github.com/ENithya23/AI-Chatbot",
    },
    {
      title: "Document Verification System",
      description: "Blockchain-based document verification system with IPFS integration.",
      link: "https://github.com/ENithya23/DocumentVerificationSystemForUniversity/tree/main/BlockChain-Based-Document-Verfication-With-IPFS-main",
    },
    {
      title: "Student detail management System",
      description: ".NET backend application to manage student information.",
      link: "https://github.com/ENithya23/studentsdetails",
    },
    {
      title: "SSO Authorization",
      description: "Single Sign-On authorization system for secure login.",
      link: "https://github.com/ENithya23/sso-auth",
    },
    {
      title: "Task Manager",
      description: "Task management app built using React and JavaScript.",
      link: "https://github.com/ENithya23/Task_manager/tree/main/src",
    },
    {
      title: "Role-Based Authorization",
      description: "Backend .NET application for role-based authorization.",
      link: "https://github.com/ENithya23/RoleAuthDemo",
    },
    {
      title: "Colour Game",
      description: "Interactive game using React, CSS, and JavaScript.",
      link: "https://github.com/ENithya23/Colour_game/tree/master/src",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map((p, index) => (
          <div className="project-card" key={index}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="github-link">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
