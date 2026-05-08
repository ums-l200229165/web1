'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: "CakrawalaSolo",
    subtitle: "News Portal Website",
    description: "Digital news platform for local information and publication in Surakarta. Developed during my internship at ATR/BPN Kota Surakarta, CakrawalaSolo was designed as a modern web-based news portal to organize and publish local information efficiently.",
    role: "Full-Stack Developer | IT Staff & Web Intern",
    tech: ["Laravel", "MySQL", "Tailwind CSS", "MongoDB"],
    contributions: [
      "Developed responsive user interface with modern design",
      "Implemented content management system for news articles",
      "Optimized website performance and SEO",
      "Integrated real-time news updates and notifications"
    ],
    thumbnail: "/images/cakrawala.png",
    status: "Completed"
  },
  {
    id: 2,
    title: "Waste Sorting Educational Game",
    subtitle: "Interactive Environmental Game",
    description: "Interactive educational game for environmental awareness in Parang Island, Karimunjawa.",
    role: "Game Developer & UI/UX Designer",
    tech: ["Construct 2", "Game Logic Design"],
    contributions: [
      "Designed engaging game mechanics for waste sorting education",
      "Developed simple and user-friendly gameplays",
      "Implemented interactive UI with educational content",
      "Supported community-based digital education initiatives"
    ],
    thumbnail: "/images/game1.png",
    status: "Completed"
  },
  {
    id: 3,
    title: "Sadhara App",
    subtitle: "Mental Health Application",
    description: "Award-winning digital mental health innovation. Part of the developer team behind Sadhara App, a mental health platform that achieved 3rd Place at International Indonesia Inventors Day 2025.",
    role: "Mobile App Developer Team",
    tech: ["Android Studio", "UI/UX", "Firebase", "Node.js", "MongoDB"],
    contributions: [
      "Built cross-platform mobile application",
      "Implemented mental health assessment features",
      "Integrated secure user authentication and data privacy",
      "Won national innovation award for mental health category"
    ],
    thumbnail: "/images/sadhara.PNG",
    status: "Award Winner"
  },
  {
    id: 4,
    title: "CBT Assessment Web Application",
    subtitle: "Educational Testing Platform",
    description: "Computer-based testing platform for educational assessment.",
    role: "Full-Stack Developer",
    tech: ["Laravel", "MySQL", "Figma"],
    contributions: [
      "Developed scalable testing platform for educational institutions",
      "Implemented secure exam environment with anti-cheating measures",
      "Created admin dashboard for test management",
      "Integrated automated grading and result analytics"
    ],
    thumbnail: "/images/cbt.png",
    status: "Completed"
  }
];

/* eslint-disable react/no-unescaped-entities */
export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);
  
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen overflow-hidden bg-[#f3f7ff]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.14),transparent_28%)]"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto flex min-h-screen w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24"
        >
          <div className="w-full mx-auto max-w-7xl">
            <div className="grid w-full items-center gap-8 sm:gap-12 lg:gap-16 grid-cols-1 md:grid-cols-[1.1fr_0.9fr]">
              {/* Teks Konten */}
              <div className="text-center md:text-left order-2 md:order-1">
                <motion.span
                  className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.35em] text-slate-500"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <span className="h-px w-6 sm:w-8 bg-slate-300 inline-block"></span>
                  hello
                </motion.span>

                <motion.h1
                  className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                >
                  I&apos;m <span className="text-blue-600">Rezza</span> Fahlevi
                </motion.h1>
              
                <motion.p
                  className="mt-4 sm:mt-6 max-w-xl mx-auto md:mx-0 text-base sm:text-lg md:text-lg lg:text-xl leading-7 sm:leading-8 text-slate-600"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                >
                 Tech Enthusiast • Digital Creator • Organizational Leader
                 Passionate about technology, leadership, and digital media - building modern, impactful, and meaningful digital experiences for communities and the future. Explore Projects, Let’s Connect!
                </motion.p>

                <motion.div
                  className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:justify-start"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                >
                  <a
                    href="#projects"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-blue-600 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 hover:bg-blue-700 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.8)]"
                  >
                    View Project
                  </a>
                  <a
                    href="#contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-slate-700 transition-all duration-300 hover:border-blue-600 hover:text-blue-600 shadow-sm"
                  >
                    Contact Me
                  </a>
                </motion.div>
              </div>

              {/* Gambar Profil */}
              <div className="relative flex justify-center md:justify-end order-1 md:order-2 mb-8 md:mb-0">
                <motion.div
                  className="relative w-full flex justify-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  <div className="absolute -left-4 -top-4 sm:-left-6 sm:-top-6 md:-left-8 md:-top-8 h-24 w-24 sm:h-32 sm:w-32 md:h-40 md:w-40 rounded-[2rem] bg-blue-200/40 blur-2xl" />
                  <div className="absolute -right-6 sm:-right-8 md:-right-12 bottom-4 sm:bottom-6 md:bottom-10 h-32 w-32 sm:h-40 sm:w-40 md:h-56 md:w-56 rounded-full bg-sky-300/20 blur-3xl" />
                  <motion.img
                    src="/rezza.jpg"
                    alt="Foto Rezza Fahlevi"
                    className="w-48 sm:w-56 md:w-64 lg:w-[320px] max-w-full rounded-[1.5rem] sm:rounded-[2rem] object-cover shadow-[0_25px_60px_-20px_rgba(15,23,42,0.35)] sm:shadow-[0_35px_90px_-25px_rgba(15,23,42,0.35)] md:shadow-[0_45px_120px_-35px_rgba(15,23,42,0.35)] border border-white/80"
                    whileHover={{ y: -6, scale: 1.01, boxShadow: "0 35px 100px -25px rgba(59, 130, 246, 0.3)" }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                  <div className="absolute inset-x-0 -bottom-6 sm:-bottom-8 md:-bottom-10 mx-auto h-12 sm:h-16 md:h-20 w-40 sm:w-56 md:w-72 rounded-full bg-gradient-to-r from-blue-300/20 via-slate-200/10 to-sky-300/20 blur-2xl sm:blur-3xl" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute right-4 sm:right-6 bottom-6 sm:bottom-10 hidden flex-col items-center gap-3 text-slate-500 md:flex">
          <span className="text-xs sm:text-sm uppercase tracking-[0.3em]">scroll down</span>
          <span className="h-10 sm:h-14 w-px bg-slate-300"></span>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.h2>
            <motion.div
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 shadow-lg border border-blue-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <motion.p
                className="text-lg text-gray-700 leading-relaxed mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                viewport={{ once: true }}
              >
                I am Rezza Fahlevi, a technology enthusiast, digital creator, and writer who is passionate about innovation, leadership, and impactful communication.
              </motion.p>
              <motion.p
                className="text-lg text-gray-700 leading-relaxed mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                viewport={{ once: true }}
              >
                My journey combines technology development, organizational experience, creative media, and writing as tools to create meaningful contributions for society.
              </motion.p>
              <motion.p
                className="text-lg text-gray-700 leading-relaxed mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.0 }}
                viewport={{ once: true }}
              >
                I have experience developing websites, digital platforms, and educational applications with a focus on modern design, functionality, and user experience.
              </motion.p>
              <motion.p
                className="text-lg text-gray-700 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                viewport={{ once: true }}
              >
                Alongside my work in technology, I actively engage in leadership and organizational activities that have strengthened my skills in collaboration, communication, project management, and strategic thinking. Beyond technology, I also enjoy writing as a way to share ideas, perspectives, and insights. For me, writing is not only about expressing thoughts, but also about inspiring people, building awareness, and creating meaningful conversations through digital media and public communication.
              </motion.p>
              <motion.p
                className="text-lg text-gray-700 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.4 }}
                viewport={{ once: true }}
              >
                I believe that technology and creativity should work together to solve real problems and create positive impact. Through every project, organization, and piece of writing, I continue to grow as a lifelong learner who is committed to innovation, leadership, and continuous self-development.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Organization Experience
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Chair of the Science Research Division (PIP), Central Java Provincial Chapter of IPM",
                  period: "Period 2023-2026"
                },
                {
                  title: "Governor BEM FKI UMS",
                  period: "Period 2023"
                },
                {
                  title: "Coordinator of IMM UMS Chapter – Internal Division",
                  period: "Period 2024-2025"
                },
                {
                  title: "Instructor Corps of the IMM City of Surakarta Branch – Chair of the Research and Development Division",
                  period: "Period 2025-2026"
                },
                {
                  title: "4th International Culture and Academic Competition UMS – President",
                  period: "Period 2025",
                  span: true
                }
              ].map((exp, index) => (
                <motion.div
                  key={index}
                  className={`bg-white rounded-lg p-6 shadow-md ${exp.span ? 'md:col-span-2' : ''}`}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)",
                    borderColor: "rgba(59, 130, 246, 0.3)"
                  }}
                  style={{ border: "1px solid transparent" }}
                >
                  <motion.h3 
                    className="text-xl font-semibold text-blue-600 mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                    viewport={{ once: true }}
                  >
                    {exp.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-600"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                  >
                    {exp.period}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Project</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      initial={{ scale: 1.1 }}
                      whileHover={{ scale: 1.2 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {project.status}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                    <p className="text-blue-600 font-medium mb-3">{project.subtitle}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span key={tech} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <div className="text-8xl opacity-20">
                  {selectedProject.title.charAt(0)}
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedProject.title}</h2>
                    <p className="text-blue-600 font-medium text-lg mb-4">{selectedProject.subtitle}</p>
                    <p className="text-gray-600 leading-relaxed">{selectedProject.description}</p>
                  </div>
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    {selectedProject.status}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Role & Technologies</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="font-medium text-gray-700 mb-2">Role:</p>
                        <p className="text-gray-600">{selectedProject.role}</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-700 mb-2">Technologies:</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tech.map((tech) => (
                            <span key={tech} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Contributions</h3>
                    <ul className="space-y-3">
                      {selectedProject.contributions.map((contribution, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-600">{contribution}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Writing Section */}
      <section id="writing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">Writing & Publication</h2>
            
            {/* Articles Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <span className="text-blue-600">✍️</span> Articles & Columns
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <motion.a
                  href="https://rahma.id/author/rezza-fahlevi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl">📰</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-600 mb-1">Rahma.id</h4>
                      <p className="text-xs text-gray-500">Digital Literacy Platform</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">Writer focusing on women, self-growth, family values, and meaningful stories.</p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read Articles <span className="ml-2">→</span>
                  </div>
                </motion.a>

                <motion.a
                  href="https://ibtimes.id/author/rezza-fahlevi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl">📰</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-600 mb-1">IBTimes.id</h4>
                      <p className="text-xs text-gray-500">Digital News Media</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">Analyzing technology trends and the social impact of digitalization in Indonesia.</p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read Articles <span className="ml-2">→</span>
                  </div>
                </motion.a>

                <motion.a
                  href="https://suaraaisyiyah.id/?s=rezza+fahlevi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl">📰</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-600 mb-1">Suara Aisyiyah</h4>
                      <p className="text-xs text-gray-500">Organization Magazine</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">Writing about empowerment, leadership, and social values.</p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read Publications <span className="ml-2">→</span>
                  </div>
                </motion.a>

                <motion.a
                  href="https://kolom.espos.id/mahasiswa-di-pesta-demokrasi-1832928"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl">📰</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-600 mb-1">Solopos</h4>
                      <p className="text-xs text-gray-500">Local Media (E-Pos)</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">&ldquo;Mahasiswa di Pesta Demokrasi&rdquo; - Reflection on the involvement of the younger generation.</p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read Column <span className="ml-2">→</span>
                  </div>
                </motion.a>

                <motion.a
                  href="https://suaramuhammadiyah.id/read/batas-usia-kader-ipm-antara-biologis-sosiologis-dan-ideologis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl">📰</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-600 mb-1">Suara Muhammadiyah</h4>
                      <p className="text-xs text-gray-500">Organization Media</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">&ldquo;Age Limits for IPM Members: Biological, Sociological, and Ideological&rdquo;</p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read Article <span className="ml-2">→</span>
                  </div>
                </motion.a>

                <motion.a
                  href="https://rezzafa.wordpress.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl">📰</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-600 mb-1">Rezza Fahlevi Blog</h4>
                      <p className="text-xs text-gray-500">Personal Blog</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">&ldquo;Sharing story and meaningful lesson&rdquo;</p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read Article <span className="ml-2">→</span>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Publications Section */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <span className="text-blue-600">📚</span> Publicaciones Científicas & Libros
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <motion.a
                  href="https://journals2.ums.ac.id/abditeknoyasa/article/view/10176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="relative h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center overflow-hidden group"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.img
                      src="/jurnal.png"
                      alt="Research Journal Cover"
                      className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                    />
                  </motion.div>
                  <div className="p-6">
                    <h4 className="font-bold text-lg mb-2">Research Journal</h4>
                    <p className="text-blue-600 text-sm font-medium mb-3">Prominent Scientific Publication</p>
                    <h5 className="font-semibold text-gray-800 mb-3">Implementation of Educational Games for Waste Sorting</h5>
                    <p className="text-gray-600 text-sm mb-3">As a Tool for Environmental Awareness among Communities in Parang Island, Karimunjawa</p>
                    <div className="space-y-2 text-xs text-gray-600 mb-4">
                      <p>📚 <strong>Journal:</strong> Abdi Teknoyasa - UMS</p>
                      <p>🎯 <strong>Topics:</strong> Educational Games, Environment, Literacy</p>
                    </div>
                    <div className="flex items-center text-blue-600 font-medium">
                      Read Publication <span className="ml-2">→</span>
                    </div>
                  </div>
                </motion.a>

                <motion.div
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="relative h-64 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center overflow-hidden group"
                    whileHover={{ scale: 1.05 }}
                  >
                  <motion.img
                    src="/buku.jpg" 
                    alt="Titik Balik Book Cover"
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                  />
                  </motion.div>
                  <div className="p-6">
                    <h5 className="font-semibold text-gray-800 mb-2">Titik Balik: Perjalanan Menemukan Perubahan</h5>
                    <p className="text-gray-600 text-sm mb-3">A work that explores personal transformation, social change, and the journey to find meaning.</p>
                    <div className="space-y-2 text-xs text-gray-600 mb-4">
                      <p>✍️ <strong>Type:</strong> Essay & Reflection</p>
                      <p>🎯 <strong>Theme:</strong> Transformation, Change, Meaning of Life</p>
                    </div>
                    <div className="inline-flex items-center text-purple-600 font-semibold">
                      📖 Karya Original | ISBN 978-634-96544-4-9
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Educational Games Section */}
      <section id="games" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">Education Game</h2>
            
            {/* Waste Sorting Game Card */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                className="order-2 md:order-1"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">♻️</span>
                    <h3 className="text-2xl font-bold text-green-700">Waste Sorting Educational Game</h3>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm font-medium text-gray-600 uppercase tracking-wider mb-2">Description</p>
                      <p className="text-gray-700 leading-relaxed">
                        An interactive educational game that teaches how to sort waste properly. Players learn to classify various types of waste (plastic, paper, metal, organic, etc.) into the appropriate bins.
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-600 uppercase tracking-wider mb-2">Educational Objectives</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-gray-700">
                          <span className="text-green-600 font-bold">•</span>
                          Raise environmental awareness
                        </li>
                        <li className="flex items-start gap-2 text-gray-700">
                          <span className="text-green-600 font-bold">•</span>
                          Teach sustainable waste management practices
                        </li>
                        <li className="flex items-start gap-2 text-gray-700">
                          <span className="text-green-600 font-bold">•</span>
                          Make learning fun and interactive
                        </li>
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="bg-white rounded-lg p-3 border border-green-200">
                        <p className="text-xs text-gray-600 mb-1">Platform</p>
                        <p className="font-semibold text-gray-800">Web-Based</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-green-200">
                        <p className="text-xs text-gray-600 mb-1">Target</p>
                        <p className="font-semibold text-gray-800">All Ages</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-green-200">
                        <p className="text-xs text-gray-600 mb-1">Status</p>
                        <p className="font-semibold text-green-600">Active</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-green-200">
                        <p className="text-xs text-gray-600 mb-1">Difficulty</p>
                        <p className="font-semibold text-gray-800">Easy - Medium</p>
                      </div>
                    </div>
                  </div>
                  <motion.a
                    href="https://rezzafa.itch.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    🎮 Play Game
                  </motion.a>
                </div>
              </motion.div>

              {/* Game Preview Images */}
              <motion.div
                className="order-1 md:order-2"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="space-y-4">
                  {/* First row - 3 images */}
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map((num) => (
                      <motion.div
                        key={num}
                        className="relative rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                          <img
                            src={`/game${num}.png`}
                            alt={`Game Screenshot ${num}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.parentElement.innerHTML = '<div class="flex items-center justify-center text-green-600 font-semibold">Game ${num}</div>';
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Second row - 2 images */}
                  <div className="grid grid-cols-2 gap-4">
                    {[4, 5].map((num) => (
                      <motion.div
                        key={num}
                        className="relative rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                          <img
                            src={`/game${num}.png`}
                            alt={`Game Screenshot ${num}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.parentElement.innerHTML = '<div class="flex items-center justify-center text-green-600 font-semibold">Game ${num}</div>';
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <p className="text-center text-sm text-gray-600 mt-4">Gameplay Screenshots & Features</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800">Contact</h2>
            <p className="text-lg text-gray-600 mb-8">Lets Connect | Lets Collaborate</p>
            <motion.div
              className="flex justify-center gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="https://instagram.com/rezzafa_"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Instagram
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/rezzafa"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                LinkedIn
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}