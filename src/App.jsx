import { useState } from "react";
import {
  FaUserCircle,
  FaProjectDiagram,
  FaTools,
  FaEnvelope,
  FaCertificate,
  FaGraduationCap,
  FaBars,
  FaTimes,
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
import StudentPdf from "./assets/Student.pdf";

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
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedGameImages, setSelectedGameImages] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItem = (label, key, Icon) => (
    <button
      onClick={() => {
        setActive(key);
        setIsMenuOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition w-full text-left
      ${active === key ? "bg-indigo-600 shadow-lg shadow-indigo-900/20" : "hover:bg-gray-700"}`}
    >
      <Icon className="text-lg" />
      <span className="font-medium">{label}</span>
    </button>
  );

  const projects = [
    {
      title: "Monster Stories",
      type: "game",
      description: "A fun and engaging monster-themed game built for interactive entertainment.",
      images: [gameA, gameS, gameD, gameF, gameG, gameH],
      demoLink: "https://drive.google.com/file/d/1-0XU5ETCmKU6pe5VHMptXonE983kf96R/view?usp=sharing",
    },
    {
      title: "Student Incident App",
      type: "web-app",
      description: "A web application for tracking and managing student conduct and incidents.",
      webAppLink: "https://studentincidentapp.netlify.app/",
      tutorialPdf: StudentPdf,
    },
  ];

  const skills = [
    { title: "Web Development", desc: "HTML, CSS, JavaScript, and React." },
    { title: "VB.NET", desc: "Desktop applications and system development." },
    { title: "Deployment", desc: "Hosting via Netlify and AWS cloud services." },
    { title: "Supabase", desc: "Backend database and authentication." },
    { title: "Technical Tools", desc: "Scratch, Cisco Packet Tracer, Proteus, AutoCAD." },
    { title: "Creative Skills", desc: "Photoshop, Painting, Drawing, Photography." },
  ];

  const certificates = [
    { img: WorldTech, title: "WorldTech", desc: "Global tech seminar on Cyber Security.", rotate: 0 },
    { img: Algorithms, title: "Algorithms and Flowchart", desc: "Problem solving using structured logic.", rotate: 0 },
    { img: Testing, title: "Testing Web App", desc: "QA testing and debugging systems.", rotate: 0 },
    { img: Labor, title: "Labor Code", desc: "Workplace laws and regulations.", rotate: 270 },
    { img: Hands, title: "Hands-on Python", desc: "Hands-on programming exercises.", rotate: 0 },
    { img: Digital, title: "Digital Literacy", desc: "Advanced digital competency.", rotate: 0 },
  ];

  const education = [
    { title: "Primary Education", school: "Sto. Tomas Elementary School (2004 - 2009)", desc: "Basic foundation." },
    { title: "Secondary Education", school: "Sulat National High School (2013 - 2014)", desc: "Secondary level." },
    { title: "DATACOM Institute of Computer Technology – MIT Graduate", school: "2014 - 2017", desc: "Multimedia and Information Tectnology." },
    { title: "Cavite State University - IT", school: "2017 - 2018", desc: "Information Technology." },
    { title: "St. Dominic College of Asia - MMA", school: "2018 - 2020", desc: "Multimedia Arts." },
    { title: "Eastern Samar State University - BSCpE", school: "2022 - 2026", desc: "BS Computer Engineering." },
  ];

  const contact = {
    email: "sacheaclan27@gmail.com",
    number: "09156544171",
    address: "Brgy. Sto. Tomas, Sulat, Eastern Samar",
    facebook: "Sache Aclan",
  };

  const renderContent = () => {
    switch (active) {
      case "personal":
        return (
          <div className="p-5 md:p-10 animate-fade-in">
            <div className="bg-gray-800 p-8 md:p-12 rounded-3xl border border-gray-700 shadow-xl">
              <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                <img src={myPic} alt="Profile" className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-indigo-500 shadow-lg" />
                <div>
                  <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Sache C. Aclan</h1>
                  <p className="text-indigo-400 text-lg md:text-xl mt-2 font-medium">BSCpE-3B | Computer Engineering Student</p>
                  <a href={resume} download className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-xl transition-all hover:scale-105 active:scale-95 font-bold shadow-lg">
                    📄 Download Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
        );

      case "projects":
        return (
          <div className="p-5 md:p-10">
            <h1 className="text-3xl font-bold mb-8 border-l-4 border-indigo-500 pl-4">Projects / Works</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.map((p, i) => (
                <div key={i} onClick={() => { setSelectedProject(p); setSelectedGameImages(0); }} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 cursor-pointer hover:border-indigo-500 transition-all hover:-translate-y-1">
                  <h2 className="text-indigo-400 font-bold text-xl">{p.title}</h2>
                  <p className="text-gray-400 text-sm mt-2">{p.description}</p>
                  <p className="text-indigo-500 text-xs mt-4 font-bold">VIEW DETAILS →</p>
                </div>
              ))}
            </div>

            {selectedProject && (
              <div onClick={() => setSelectedProject(null)} className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4 overflow-y-auto">
                <div onClick={(e) => e.stopPropagation()} className="bg-gray-900 p-6 md:p-8 rounded-2xl max-w-2xl w-full my-auto border border-gray-700">
                  <h2 className="text-indigo-400 text-2xl font-bold mb-4 text-center">{selectedProject.title}</h2>
                  {selectedProject.type === "game" ? (
                    <>
                      <img src={selectedProject.images[selectedGameImages]} className="w-full rounded-xl mb-4 object-contain max-h-64 md:max-h-96 bg-black" />
                      <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {selectedProject.images.map((_, idx) => (
                          <button key={idx} onClick={() => setSelectedGameImages(idx)} className={`w-3 h-3 rounded-full transition ${selectedGameImages === idx ? "bg-indigo-500 scale-125" : "bg-gray-600"}`} />
                        ))}
                      </div>
                      <div className="flex justify-center"><a href={selectedProject.demoLink} target="_blank" className="bg-indigo-600 px-6 py-2 rounded-lg font-bold">🎮 Open Game Demo</a></div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-4">
                      <a href={selectedProject.webAppLink} target="_blank" className="bg-indigo-600 w-full text-center py-3 rounded-lg font-bold">🌐 Visit Web App</a>
                      <a href={selectedProject.tutorialPdf} download className="bg-green-600 w-full text-center py-3 rounded-lg font-bold">📄 Download Tutorial</a>
                    </div>
                  )}
                  <button onClick={() => setSelectedProject(null)} className="mt-8 w-full bg-gray-800 py-2 rounded-lg text-gray-400">Close</button>
                </div>
              </div>
            )}
          </div>
        );

      case "skills":
        return (
          <div className="p-5 md:p-10">
            <h1 className="text-3xl font-bold mb-8 border-l-4 border-indigo-500 pl-4">Skills</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((s, i) => (
                <div key={i} onClick={() => setSelectedSkill(s)} className="bg-gray-800 p-5 rounded-xl border border-gray-700 cursor-pointer hover:bg-gray-750 transition-colors">
                  <h2 className="text-indigo-400 font-bold">{s.title}</h2>
                  <p className="text-gray-500 text-xs mt-1">Tap to learn more</p>
                </div>
              ))}
            </div>
            {selectedSkill && (
              <div onClick={() => setSelectedSkill(null)} className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
                <div onClick={(e) => e.stopPropagation()} className="bg-gray-900 p-8 rounded-2xl max-w-sm w-full text-center border border-gray-700">
                  <h2 className="text-indigo-400 text-2xl font-bold mb-4">{selectedSkill.title}</h2>
                  <p className="text-gray-300 leading-relaxed">{selectedSkill.desc}</p>
                  <button onClick={() => setSelectedSkill(null)} className="mt-8 bg-indigo-600 w-full py-2 rounded-lg font-bold">Got it</button>
                </div>
              </div>
            )}
          </div>
        );

      case "certifications":
        return (
          <div className="p-5 md:p-10">
            <h1 className="text-3xl font-bold mb-8 border-l-4 border-indigo-500 pl-4">Certifications</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {certificates.map((c, i) => (
                <div key={i} onClick={() => setSelectedCert(c)} className="bg-gray-800 p-3 rounded-xl border border-gray-700 cursor-pointer hover:scale-105 transition-transform">
                  <img src={c.img} style={{ transform: `rotate(${c.rotate}deg)` }} className="w-full h-32 md:h-48 object-contain rounded-lg" />
                  <h2 className="text-indigo-400 text-center mt-3 text-sm md:text-base font-semibold truncate">{c.title}</h2>
                </div>
              ))}
            </div>
            {selectedCert && (
              <div onClick={() => setSelectedCert(null)} className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4">
                <div onClick={(e) => e.stopPropagation()} className="bg-gray-900 p-6 rounded-2xl max-w-3xl w-full border border-gray-700">
                  <img src={selectedCert.img} style={{ transform: `rotate(${selectedCert.rotate}deg)` }} className="w-full max-h-[60vh] object-contain rounded-lg" />
                  <h2 className="text-indigo-400 text-2xl text-center mt-6 font-bold">{selectedCert.title}</h2>
                  <p className="text-gray-300 text-center mt-2">{selectedCert.desc}</p>
                  <button onClick={() => setSelectedCert(null)} className="mt-6 w-full bg-indigo-600 py-3 rounded-lg font-bold">Close View</button>
                </div>
              </div>
            )}
          </div>
        );

      case "education":
        return (
          <div className="p-5 md:p-10">
            <h1 className="text-3xl font-bold mb-8 border-l-4 border-indigo-500 pl-4">Education</h1>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                  <h2 className="text-indigo-400 font-bold text-lg">{edu.title}</h2>
                  <p className="text-gray-200 font-medium text-sm">{edu.school}</p>
                  <p className="text-gray-400 text-xs mt-2 italic">{edu.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "contact":
        return (
          <div className="p-5 md:p-10">
            <h1 className="text-3xl font-bold mb-8 border-l-4 border-indigo-500 pl-4">Get In Touch</h1>
            <div onClick={() => setSelectedContact(contact)} className="bg-indigo-600/10 p-8 rounded-3xl border-2 border-dashed border-indigo-500/50 cursor-pointer hover:bg-indigo-600/20 transition-all text-center group max-w-md">
              <FaEnvelope className="text-indigo-400 text-5xl mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-indigo-300 font-bold text-lg">Click to reveal details</p>
            </div>
            {selectedContact && (
              <div onClick={() => setSelectedContact(null)} className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
                <div onClick={(e) => e.stopPropagation()} className="bg-gray-900 p-8 rounded-2xl max-w-sm w-full border border-gray-700 shadow-2xl">
                  <h2 className="text-indigo-400 text-2xl font-bold mb-6 text-center">Contact Info</h2>
                  <div className="space-y-4 text-gray-300">
                    <p className="flex items-center gap-3"><span>📧</span> {contact.email}</p>
                    <p className="flex items-center gap-3"><span>📱</span> {contact.number}</p>
                    <p className="flex items-center gap-3"><span>📍</span> {contact.address}</p>
                    <p className="flex items-center gap-3"><span>👍</span> {contact.facebook}</p>
                  </div>
                  <button onClick={() => setSelectedContact(null)} className="mt-8 w-full bg-indigo-600 py-2 rounded-lg font-bold shadow-lg shadow-indigo-900/40">Close</button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return <div className="p-10">Select a section</div>;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-900 text-white overflow-hidden font-sans">
      
      {/* MOBILE TOP BAR */}
      <div className="md:hidden flex items-center justify-between p-5 bg-gray-800 border-b border-gray-700 z-50 shadow-md">
        <div className="flex items-center gap-3">
            <img src={myPic} className="w-8 h-8 rounded-full object-cover border border-indigo-500" />
            <h1 className="font-bold tracking-tight">Sache Aclan</h1>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-2xl text-indigo-400 active:scale-90 transition-transform">
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* SIDEBAR */}
      <div className={`
        fixed inset-0 z-[60] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:flex
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
        w-72 bg-gray-800 p-6 border-r border-gray-700 flex flex-col
      `}>
        <div className="text-center mb-10 hidden md:block">
          <img src={myPic} className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-indigo-500 shadow-xl mb-4" />
          <h1 className="font-bold text-lg">Aclan, Sache C.</h1>
          <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Portfolio</p>
        </div>

        <nav className="space-y-2 flex-1">
          {menuItem("Personal Info", "personal", FaUserCircle)}
          {menuItem("Projects / Works", "projects", FaProjectDiagram)}
          {menuItem("Skills Section", "skills", FaTools)}
          {menuItem("Certifications", "certifications", FaCertificate)}
          {menuItem("Education", "education", FaGraduationCap)}
          {menuItem("Contact", "contact", FaEnvelope)}
        </nav>

        <div className="mt-auto pt-6 text-center text-gray-600 text-[10px] uppercase tracking-tighter">
            © 2026 Sache Aclan
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden transition-opacity" onClick={() => setIsMenuOpen(false)}></div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black">
        {renderContent()}
      </main>
    </div>
  );
}