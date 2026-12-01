import { FaBriefcase, FaCheckCircle, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';

const experiences = [
  {
    role: "AI Deployment Engineer & Python Developer (Team Lead)",
    company: "Criterion Tech",
    location: "Lucknow, India",
    period: "Apr 2024 – Present",
    duration: "2.5+ Years",
    current: true,
    summary:
      "Leading production AI/MLOps engineering, containerized microservice architecture, and real-time hospital IoT telemetry pipelines.",
    achievements: [
      "Spearheaded zero-downtime migration of 28+ hospital microservices (12-lead ECG APIs, IoT monitors, Audio DSP engines) into self-healing Docker & Nginx infrastructure with 99.9% uptime.",
      "Architected end-to-end Computer Vision & Generative AI pipelines (YOLOv8/11, EasyOCR, Google Gemini Multimodal API) for automated clinical diagnostics and report generation.",
      "Engineered high-concurrency FastAPI/Flask REST services and multi-threaded WebSocket servers handling real-time ICU telemetry with zero packet loss.",
      "Deployed INT8-quantized Edge AI models on Raspberry Pi with hardware GPIO alerting and automated Node-RED workflows integrated into hospital HIS APIs."
    ],
    tech: ["Docker", "MicroK8s", "Python", "FastAPI", "Flask", "YOLOv8/11", "Gemini API", "Node-RED", "WebSockets", "Nginx"]
  },
  {
    role: "Senior Technical Trainer & System Administrator",
    company: "Softech / Aptech Computer Education",
    location: "Lucknow, India",
    period: "Apr 2016 – Apr 2024",
    duration: "8 Years",
    current: false,
    summary:
      "Led technical instruction in Python, databases, and Linux systems while managing enterprise lab infrastructure.",
    achievements: [
      "Trained and mentored 500+ students and 15+ instructors across Python, SQL/DBMS, Web Architecture, and Linux with a 90%+ distinction certification rate.",
      "Administered multi-node Linux laboratory infrastructure maintaining 99% uptime and guiding real-world student automation capstone projects."
    ],
    tech: ["Python", "Linux Admin", "SQL / DBMS", "C / C++", "System Architecture", "Mentorship"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-10 bg-gray-900/60 text-white border-t border-gray-800/80 relative">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Work <span className="text-gradient-cyan">Experience</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            10+ years in technology — combining 2.5+ years of production AI/MLOps team leadership with 8 years of systems administration and technical mentorship.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 md:before:ml-6 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-cyan-500/50 before:to-gray-800">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-12 md:pl-16">
              {/* Timeline Node */}
              <div
                className={`absolute left-2.5 md:left-3.5 top-6 w-5 h-5 rounded-full border-4 border-gray-950 flex items-center justify-center ${
                  exp.current ? 'bg-emerald-400 shadow-lg shadow-emerald-400/50' : 'bg-blue-500'
                }`}
              />

              {/* Experience Card */}
              <div className="bg-gray-950/80 p-6 md:p-8 rounded-2xl border border-gray-800 hover:border-blue-500/40 transition-all glass-card">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      {exp.current && (
                        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 rounded-full">
                          Current Role
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 text-[10px] font-mono bg-blue-950/70 text-blue-300 border border-blue-800/60 rounded-full">
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-blue-400 font-semibold text-sm md:text-base flex items-center gap-2 mt-1">
                      <FaBriefcase className="text-xs" /> {exp.company}
                    </p>
                  </div>

                  <div className="text-xs text-gray-400 font-mono space-y-1 md:text-right shrink-0">
                    <p className="flex items-center md:justify-end gap-1.5 text-gray-300">
                      <FaCalendarAlt className="text-blue-400" /> {exp.period}
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <FaMapMarkerAlt className="text-cyan-400" /> {exp.location}
                    </p>
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{exp.summary}</p>

                <ul className="space-y-2.5 mb-5">
                  {exp.achievements.map((item, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-gray-300 leading-relaxed">
                      <FaCheckCircle className="text-emerald-400 mt-1 shrink-0 text-xs" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-800/80">
                  {exp.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2.5 py-0.5 bg-gray-900 text-blue-300 rounded border border-gray-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
