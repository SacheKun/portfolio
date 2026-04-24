import { useState } from "react";
import {
  FaUserCircle,
  FaProjectDiagram,
  FaTools,
  FaEnvelope,
  FaCertificate,
  FaGraduationCap,
} from "react-icons/fa";

// IMAGES
import Algorithms from "./assets/Certificates/Algorithms.png";
import WorldTech from "./assets/Certificates/WorldTech.png";
import Labor from "./assets/Certificates/Labor.png";
import Digital from "./assets/Certificates/Digital.png";
import Hands from "./assets/Certificates/Hands.png";
import Testing from "./assets/Certificates/Testing.png";

// FILES
import resume from "./assets/resume.pdf";
import myPic from "./assets/Info/Mypic.jpg";
import StudentPdf from "./assets/Student.pdf"; // Import the tutorial PDF

// GAME IMAGES
import gameA from "./assets/Games/a.png";
import gameS from "./assets/Games/s.png";
import gameD from "./assets/Games/d.png";
import gameF from "./assets/Games/f.png";
import gameG from "./assets/Games/g.png";
import gameH from "./assets/Games/h.png";

export default function App() {
  const [active, setActive] = useState("personal");
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null); // New state for projects
  const [selectedGameImages, setSelectedGameImages] = useState(0); // New state for game images

  const menuItem = (label, key, Icon) => (
    <button
      onClick={() => setActive(key)}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition w-full text-left
      ${active === key ? "bg-indigo-600" : "hover:bg-gray-700"}`}
    >
      <Icon />
      {label}
    </button>
  );

  // ================= PROJECTS =================
  // ================= PROJECTS =================
const projects = [
  {
    title: "Monster Stories",
    type: "game",
    description: "A fun and engaging monster-themed game.",
    images: [gameA, gameS, gameD, gameF, gameG, gameH],
    demoLink:
      "https://drive.google.com/file/d/1-0XU5ETCmKU6pe5VHMptXonE983kf96R/view?usp=sharing",
  },
  {
    title: "Student Incident App",
    type: "web-app",
    description: "A web application for managing student incidents.",
    webAppLink: "https://studentincidentapp.netlify.app/",
    tutorialPdf: StudentPdf,
  },
];

  // ================= SKILLS =================
  const skills = [
    {
      title: "Web Development",
      desc: "I build responsive websites using HTML, CSS, JavaScript, and React.",
    },
    {
      title: "VB.NET",
      desc: "Used for desktop applications and system development using .NET framework.",
    },
    {
      title: "Deployment (AWS & Netlify)",
      desc: "Hosting websites using Netlify and AWS cloud services.",
    },
    {
      title: "Supabase",
      desc: "Backend services including database and authentication.",
    },
    {
      title: "Technical Tools",
      desc: "Scratch, Cisco Packet Tracer, Proteus, AutoCAD.",
    },
    {
      title: "Creative Skills",
      desc: "Photoshop, Painting, Drawing, Photography.",
    },
  ];

  // ================= CERTIFICATES =================
  const certificates = [
    {
      img: WorldTech,
      title: "WorldTect",
      desc: "Global tech seminar on innovation.",
      rotate: 0,
    },
    {
      img: Algorithms,
      title: "Algorithms and Flowcharts",
      desc: "Problem solving using structured logic.",
      rotate: 0,
    },
    {
      img: Testing,
      title: "Testing Web Application",
      desc: "QA testing and debugging systems.",
      rotate: 0,
    },
    {
      img: Labor,
      title: "Labor Code Seminar Workshop",
      desc: "Workplace laws and regulations seminar.",
      rotate: 270,
    },
    {
      img: Hands,
      title: "Hands-On Python",
      desc: "Python programming exercises and projects.",
      rotate: 0,
    },
    {
      img: Digital,
      title: "Digital Literacy",
      desc: "Basic and advanced digital skills.",
      rotate: 0,
    },
  ];

  // ================= EDUCATION =================
  const education = [
    {
      title: "Primary Education",
      school: "Sto. Tomas Elementary School (2004 - 2009)",
      desc: "Basic academic foundation.",
    },
    {
      title: "Secondary Education",
      school: "Sulat National High School (2013 - 2014)",
      desc: "Secondary level education and discipline.",
    },
    {
      title: "DATACOM – MIT Graduate",
      school: "2014 - 2017",
      desc: "Multimedia and Information Technology.",
    },
    {
      title: "Cavite State University - IT",
      school: "2017 - 2018",
      desc: "Information Technology studies.",
    },
    {
      title: "St. Dominic College of Asia - MMA",
      school: "2018 - 2020",
      desc: "Multimedia Arts.",
    },
    {
      title: "Easter Samar State University - BSCpE",
      school: "2022 - 2026",
      desc: "BS Computer Engineering studies.",
    },
  ];

  // ================= CONTACT =================
  const contact = {
    email: "sacheaclan27@gmail.com",
    number: "09156544171",
    address: "Brgy. Sto. Tomas, Sulat, Eastern Samar",
    facebook: "Sache Aclan",
  };

  const renderContent = () => {
    switch (active) {
      // ================= PERSONAL =================
      case "personal":
        return (
          <div className="p-10">
            <div className="bg-gray-800 p-10 rounded-2xl border border-gray-700">
              <div className="flex items-center gap-4 mb-6">
                {/* PROFILE IMAGE */}
                <img
                  src={myPic}
                  alt="My Picture"
                  className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500"
                />

                <div>
                  <h1 className="text-3xl font-bold">Sache C. Aclan</h1>
                  <p className="text-gray-400">
                    BSCpE-3B | Computer Engineering Student
                  </p>
                </div>
              </div>

              {/* RESUME DOWNLOAD */}
              <a
                href={resume}
                download
                className="inline-block mt-4 bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg transition"
              >
                📄 Download Resume
              </a>
            </div>
          </div>
        );

   // ================= PROJECTS =================
case "projects":
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Projects / Works</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <div
            key={i}
            onClick={() => {
              setSelectedProject(project);
              setSelectedGameImages(0);
            }}
            className="
              bg-gray-800 p-5 rounded-xl border border-gray-700 
              cursor-pointer transition-all duration-300
              hover:scale-105 hover:-translate-y-2
              hover:shadow-[0_0_25px_rgba(99,102,241,0.4)]
              hover:border-indigo-500
              group
            "
          >
            <h2 className="text-indigo-400 font-bold text-xl group-hover:text-indigo-300 transition">
              {project.title}
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              {project.description}
            </p>

            <p className="text-gray-500 text-xs mt-4 opacity-0 group-hover:opacity-100 transition">
              Click to view details →
            </p>
          </div>
        ))}
      </div>

      {/* POPUP MODAL */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              bg-gray-900 p-6 rounded-xl max-w-2xl w-full
              animate-[fadeIn_0.2s_ease-in-out]
            "
          >
            <h2 className="text-indigo-400 text-2xl font-bold mb-4 text-center">
              {selectedProject.title}
            </h2>

            {/* GAME PROJECT */}
            {selectedProject.type === "game" && (
              <>
                <img
                  src={selectedProject.images[selectedGameImages]}
                  className="w-full rounded-lg mb-4 object-contain max-h-96"
                />

                <div className="flex justify-center gap-2 mb-4">
                  {selectedProject.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedGameImages(index)}
                      className={`w-3 h-3 rounded-full transition ${
                        selectedGameImages === index
                          ? "bg-indigo-500 scale-125"
                          : "bg-gray-600 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex justify-center">
                  <a
                    href={selectedProject.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      bg-indigo-600 px-5 py-2 rounded-lg
                      hover:bg-indigo-500 hover:scale-105
                      transition-all duration-300
                    "
                  >
                    🎮 Open Game Demo
                  </a>
                </div>
              </>
            )}

            {/* WEB APP PROJECT */}
            {selectedProject.type === "web-app" && (
              <div className="flex flex-col items-center gap-3 mt-4">
                <a
                  href={selectedProject.webAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    bg-indigo-600 px-5 py-2 rounded-lg
                    hover:bg-indigo-500 hover:scale-105
                    transition-all duration-300
                  "
                >
                  🌐 Visit Web App
                </a>

                <a
                  href={selectedProject.tutorialPdf}
                  download
                  className="
                    bg-green-600 px-5 py-2 rounded-lg
                    hover:bg-green-500 hover:scale-105
                    transition-all duration-300
                  "
                >
                  📄 Download Tutorial
                </a>
              </div>
            )}

            {/* CLOSE BUTTON */}
            <div className="flex justify-center mt-6">
              <button
                onClick={() => setSelectedProject(null)}
                className="
                  bg-gray-700 px-8 py-2 rounded-lg
                  hover:bg-gray-600 hover:scale-105
                  transition-all duration-300
                "
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

      // ================= SKILLS =================
      case "skills":
        return (
          <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Skills Section</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedSkill(skill)}
                  className="bg-gray-800 p-5 rounded-xl border border-gray-700 cursor-pointer hover:scale-105 transition"
                >
                  <h2 className="text-indigo-400 font-bold">{skill.title}</h2>
                  <p className="text-gray-400 text-sm mt-2">Click to view</p>
                </div>
              ))}
            </div>

            {selectedSkill && (
              <div
                onClick={() => setSelectedSkill(null)}
                className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-gray-900 p-6 rounded-xl max-w-2xl w-full"
                >
                  <h2 className="text-indigo-400 text-2xl font-bold text-center">
                    {selectedSkill.title}
                  </h2>
                  <p className="text-gray-300 text-center mt-4">
                    {selectedSkill.desc}
                  </p>

                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="mt-6 w-full bg-indigo-600 py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      // ================= EDUCATION =================
      case "education":
        return (
          <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Education</h1>

            <div className="space-y-6">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="bg-gray-800 p-5 rounded-xl border border-gray-700"
                >
                  <h2 className="text-indigo-400 font-bold">{edu.title}</h2>
                  <p className="text-gray-200 font-semibold">{edu.school}</p>
                  <p className="text-gray-400 text-sm mt-2">{edu.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      // ================= CERTIFICATIONS =================
      case "certifications":
        return (
          <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Certifications</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certificates.map((cert, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedCert(cert)}
                  className="bg-gray-800 p-4 rounded-xl border border-gray-700 cursor-pointer hover:scale-110 transition"
                >
                  <img
                    src={cert.img}
                    style={{ transform: `rotate(${cert.rotate}deg)` }}
                    className="w-full h-48 object-contain rounded-lg"
                  />
                  <h2 className="text-indigo-400 text-center mt-2 font-semibold">
                    {cert.title}
                  </h2>
                </div>
              ))}
            </div>

            {selectedCert && (
              <div
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-gray-900 p-6 rounded-xl max-w-3xl w-full"
                >
                  <img
                    src={selectedCert.img}
                    style={{ transform: `rotate(${selectedCert.rotate}deg)` }}
                    className="w-full rounded-lg"
                  />

                  <h2 className="text-indigo-400 text-2xl text-center mt-4">
                    {selectedCert.title}
                  </h2>

                  <p className="text-gray-300 text-center mt-2">
                    {selectedCert.desc}
                  </p>

                  <button
                    onClick={() => setSelectedCert(null)}
                    className="mt-4 w-full bg-indigo-600 py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      // ================= CONTACT =================
      case "contact":
        return (
          <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Contact</h1>

            <div
              onClick={() => setSelectedContact(contact)}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700 cursor-pointer hover:scale-105 transition max-w-md"
            >
              <FaEnvelope className="text-indigo-400 text-3xl mb-3" />
              <p className="text-gray-300">Click to view contact details</p>
            </div>

            {selectedContact && (
              <div
                onClick={() => setSelectedContact(null)}
                className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-gray-900 p-6 rounded-xl max-w-md w-full text-center"
                >
                  <h2 className="text-indigo-400 text-2xl font-bold mb-4">
                    Contact Details
                  </h2>

                  <p>📧 {contact.email}</p>
                  <p className="mt-2">📱 {contact.number}</p>
                  <p className="mt-2">📍 {contact.address}</p>
                  <p className="mt-2">👍 {contact.facebook}</p>

                  <button
                    onClick={() => setSelectedContact(null)}
                    className="mt-6 w-full bg-indigo-600 py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return <div className="p-10 text-gray-300">Select a section</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* SIDEBAR */}
      <div className="w-64 bg-gray-800 p-6 border-r border-gray-700">
        <div className="text-center mb-10">
          <img
            src={myPic}
            className="w-16 h-16 rounded-full object-cover mx-auto border border-indigo-500"
          />
          <h1 className="mt-2 font-bold">Aclan, Sache C.</h1>
        </div>

        {menuItem("Personal Information", "personal", FaUserCircle)}
        {menuItem("Projects / Works", "projects", FaProjectDiagram)}
        {menuItem("Skills Section", "skills", FaTools)}
        {menuItem("Certifications", "certifications", FaCertificate)}
        {menuItem("Education", "education", FaGraduationCap)}
        {menuItem("Contact", "contact", FaEnvelope)}
      </div>

      {/* MAIN */}
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>
    </div>
  );
}
