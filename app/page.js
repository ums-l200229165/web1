'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

// Contact Form Component
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: data.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus({ type: 'error', message: data.error || 'Gagal mengirim pesan' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Terjadi kesalahan. Silakan coba lagi.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 shadow-lg border border-blue-100">
      <h3 className="text-2xl font-bold text-gray-800 mb-8">Send Me a Message</h3>

      {status && (
        <motion.div
          className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            status.type === 'success'
              ? 'bg-green-100 border border-green-300 text-green-800'
              : 'bg-red-100 border border-red-300 text-red-800'
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <i className={`fas ${status.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
          <span>{status.message}</span>
        </motion.div>
      )}

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Nama</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all"
            placeholder="Nama lengkap Anda"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all"
            placeholder="email@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all"
            placeholder="Topik pesan Anda"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Pesan</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
            placeholder="Tulis pesan Anda di sini..."
          ></textarea>
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <i className="fas fa-spinner fa-spin"></i>
              Mengirim...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <i className="fas fa-paper-plane"></i>
              Kirim Pesan
            </span>
          )}
        </motion.button>
      </div>
    </form>
  );
}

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
    status: "Completed",
    impact: "Meningkatkan pengalaman pembaca dengan tampilan modern dan sistem berita real-time untuk audience Surakarta."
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
    status: "Completed",
    impact: "Memperkuat kesadaran lingkungan melalui game edukasi interaktif yang dirancang untuk semua usia."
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
    status: "Award Winner",
    impact: "Mendukung pengembangan aplikasi kesehatan mental yang meraih penghargaan inovasi nasional."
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
    status: "Completed",
    impact: "Menghadirkan platform tes yang aman dan efisien untuk institusi pendidikan.",
    url: "#"
  },
  {
    id: 5,
    title: "Task Management Web",
    subtitle: "Productivity & Task Tracker",
    description: "A task management web app built to organize, track, and complete daily work items with a clean and responsive interface.",
    role: "Web Developer",
    tech: ["Next.js", "Tailwind CSS", "JavaScript", "Vercel"],
    contributions: [
      "Designed the project dashboard for task creation and progress tracking",
      "Implemented responsive UI and interactive task controls",
      "Deployed the app to Vercel for fast and reliable access",
      "Optimized experience for desktop and mobile users"
    ],
    thumbnail: "/images/task.png",
    status: "Live",
    impact: "Mempercepat alur kerja dengan fitur manajemen tugas yang jelas dan dapat diakses kapan saja.",
    url: "https://task-management-rezza.vercel.app"
  }
];

const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML & CSS']
  },
  {
    category: 'Backend',
    items: ['Laravel', 'Node.js', 'MySQL', 'MongoDB', 'Firebase']
  },
  {
    category: 'Design & Content',
    items: ['Figma', 'UI/UX', 'Digital Writing', 'Content Strategy']
  }
];

const testimonials = [
  {
    quote: 'Rezza consistently delivers polished digital experiences with strong attention to usability and storytelling.',
    name: 'Dr. Aulia Rahma',
    role: 'Mentor IPM Central Java'
  },
  {
    quote: 'His ability to lead teams and translate complex problems into practical solutions is impressive.',
    name: 'Budi Santoso',
    role: 'Project Partner'
  },
  {
    quote: 'Rezza combines technical skill, creative thinking, and strong communication in every project.',
    name: 'Siti Nurhaliza',
    role: 'Collaborator & Content Editor'
  }
];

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
                 Passionate about technology, leadership, and digital media — building modern, impactful digital products for communities, education, and organizations. Explore Projects, Let’s Connect!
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
                  <a
                    href="/Rezza_Fahlevi_CV.pdf"
                    download
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-all duration-300 hover:bg-slate-800 shadow-sm"
                  >
                    Download CV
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
              className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { icon: 'fa-laptop-code', title: 'Tech Enthusiast', desc: 'Passionate about developing modern, user-centric digital solutions with latest technologies and best practices.' },
                { icon: 'fa-lightbulb', title: 'Digital Creator', desc: 'Creating meaningful digital experiences through innovative design, creative thinking, and strategic problem-solving.' },
                { icon: 'fa-pen', title: 'Content Creator', desc: 'Sharing ideas and insights through writing on platforms like Rahma.id, IBTimes.id, and other media.' }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-xl p-8 shadow-md border border-blue-100 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)" }}
                >
                  <div className="text-4xl text-blue-600 mb-4">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-10 shadow-lg border border-blue-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <motion.p
                className="text-lg text-gray-700 leading-relaxed mb-6 pb-6 border-b border-blue-200"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <span className="font-semibold text-blue-600 text-xl">I am Rezza Fahlevi</span>, a technology enthusiast, digital creator, and writer who is passionate about innovation, leadership, and impactful communication.
              </motion.p>
              <div className="space-y-4">
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <i className="fas fa-check-circle text-blue-600 text-xl mt-1 flex-shrink-0"></i>
                  <p className="text-gray-700">My journey combines <strong>technology development</strong>, <strong>organizational experience</strong>, creative media, and writing as tools to create meaningful contributions for society.</p>
                </motion.div>
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  viewport={{ once: true }}
                >
                  <i className="fas fa-check-circle text-blue-600 text-xl mt-1 flex-shrink-0"></i>
                  <p className="text-gray-700">I have experience developing <strong>websites</strong>, <strong>digital platforms</strong>, and <strong>educational applications</strong> with focus on modern design, functionality, and user experience.</p>
                </motion.div>
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  viewport={{ once: true }}
                >
                  <i className="fas fa-check-circle text-blue-600 text-xl mt-1 flex-shrink-0"></i>
                  <p className="text-gray-700">Actively engaged in <strong>leadership and organizational activities</strong> that strengthened collaboration, communication, project management, and strategic thinking skills.</p>
                </motion.div>
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  viewport={{ once: true }}
                >
                  <i className="fas fa-check-circle text-blue-600 text-xl mt-1 flex-shrink-0"></i>
                  <p className="text-gray-700">I believe that <strong>technology and creativity should work together</strong> to solve real problems and create positive impact on society.</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Skills & Tools</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {skills.map((skill) => (
                <motion.div
                  key={skill.category}
                  className="bg-white rounded-3xl p-8 shadow-md border border-slate-200"
                  whileHover={{ y: -6, boxShadow: '0 25px 50px rgba(15, 23, 42, 0.08)' }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-5">{skill.category}</h3>
                  <div className="space-y-3">
                    {skill.items.map((item) => (
                      <p key={item} className="text-gray-600 flex items-center gap-3">
                        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                        {item}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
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
              className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Organization Experience
            </motion.h2>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-purple-600 transform md:-translate-x-1/2"></div>

              <div className="space-y-8 md:space-y-12">
                {[
                  {
                    title: "Chair of the Science Research Division (PIP), Central Java Provincial Chapter of IPM",
                    period: "2023 - 2026",
                    icon: "fa-microscope",
                    side: "left"
                  },
                  {
                    title: "Governor BEM FKI UMS",
                    period: "2023",
                    icon: "fa-crown",
                    side: "right"
                  },
                  {
                    title: "Coordinator of IMM UMS Chapter – Internal Division",
                    period: "2024 - 2025",
                    icon: "fa-users",
                    side: "left"
                  },
                  {
                    title: "Instructor Corps of the IMM City of Surakarta Branch – Chair of the Research and Development Division",
                    period: "2025 - 2026",
                    icon: "fa-book",
                    side: "right"
                  },
                  {
                    title: "4th International Culture and Academic Competition UMS – President",
                    period: "2025",
                    icon: "fa-globe",
                    side: "left"
                  }
                ].map((exp, index) => (
                  <motion.div
                    key={index}
                    className={`relative md:flex md:${exp.side === 'left' ? 'flex-row-reverse' : 'flex-row'}`}
                    initial={{ opacity: 0, x: exp.side === 'left' ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {/* Circle on timeline */}
                    <div className="absolute left-0 md:left-1/2 top-6 md:top-4 w-8 h-8 bg-white border-4 border-blue-600 rounded-full transform md:-translate-x-1/2 flex items-center justify-center">
                      <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    </div>

                    {/* Content */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${exp.side === 'left' ? 'md:pr-8' : 'md:pl-8'}`}>
                      <motion.div
                        className="bg-white rounded-lg p-6 shadow-md border border-blue-100"
                        whileHover={{
                          y: -5,
                          boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)"
                        }}
                      >
                        <div className="flex items-start gap-4">
                          <div className="text-2xl text-blue-600 flex-shrink-0">
                            <i className={`fas ${exp.icon}`}></i>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">{exp.title}</h3>
                            <div className="flex items-center gap-2 text-blue-600 font-semibold">
                              <i className="fas fa-calendar-alt text-sm"></i>
                              <p>{exp.period}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Testimonials</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-3xl p-8 shadow-md border border-blue-100"
                  whileHover={{ y: -5, boxShadow: '0 20px 45px rgba(59, 130, 246, 0.12)' }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-gray-700 mb-8 text-sm leading-relaxed">“{testimonial.quote}”</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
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
                    <p className="text-sm text-slate-500 mt-4">{project.impact}</p>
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
                className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors shadow-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Thumbnail/Image Section */}
              <div className="relative h-72 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden flex items-center justify-center">
                {selectedProject.thumbnail ? (
                  <motion.img
                    src={selectedProject.thumbnail}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                ) : (
                  <div className="text-center">
                    <i className="fas fa-image text-8xl opacity-30 text-gray-400 mb-4"></i>
                    <p className="text-gray-400">No Image Available</p>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {selectedProject.status}
                </div>
              </div>

              <div className="p-8">
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-gray-800 mb-2">{selectedProject.title}</h2>
                  <p className="text-blue-600 font-medium text-lg mb-4">{selectedProject.subtitle}</p>
                  <p className="text-gray-600 text-lg leading-relaxed">{selectedProject.description}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                      <i className="fas fa-briefcase text-blue-600"></i>
                      Role & Technologies
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <p className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                          <i className="fas fa-user text-blue-600"></i>
                          Role:
                        </p>
                        <p className="text-gray-600 pl-7">{selectedProject.role}</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                          <i className="fas fa-wrench text-blue-600"></i>
                          Technologies:
                        </p>
                        <div className="flex flex-wrap gap-2 pl-7">
                          {selectedProject.tech.map((tech) => (
                            <span key={tech} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                      <i className="fas fa-star text-blue-600"></i>
                      Key Contributions
                    </h3>
                    <ul className="space-y-4">
                      {selectedProject.contributions.map((contribution, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + index * 0.05 }}
                        >
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-600">{contribution}</p>
                        </motion.li>
                      ))}
                    </ul>
                    {selectedProject.url && (
                      <div className="mt-8">
                        <a
                          href={selectedProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition-colors"
                        >
                          Visit Project
                        </a>
                      </div>
                    )}
                  </motion.div>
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
                <i className="fas fa-pen-fancy text-blue-600"></i> Articles & Columns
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
                    <i className="fas fa-newspaper text-2xl text-blue-600"></i>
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
                    <i className="fas fa-newspaper text-2xl text-blue-600"></i>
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
                    <i className="fas fa-newspaper text-2xl text-blue-600"></i>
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
                    <i className="fas fa-newspaper text-2xl text-blue-600"></i>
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
                    <i className="fas fa-newspaper text-2xl text-blue-600"></i>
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
                    <i className="fas fa-newspaper text-2xl text-blue-600"></i>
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
                <span className="text-blue-600">📚</span> Publication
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
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">Get In Touch</h2>
            <p className="text-center text-gray-600 text-lg mb-12">Lets Connect | Lets Collaborate</p>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <ContactForm />
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="bg-white rounded-lg p-8 shadow-lg border border-blue-100">
                  <h3 className="text-2xl font-bold text-gray-800 mb-8">Connect With Me</h3>
                  
                  <div className="space-y-6">
                    <a href="mailto:masrezzapkj@gmail.com" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white group-hover:bg-blue-700 transition-all transform group-hover:scale-110">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 group-hover:text-blue-600">Email</p>
                        <p className="text-gray-600 text-sm">masrezzapkj@gmail.com</p>
                      </div>
                    </a>

                    <a href="https://instagram.com/rezzafa_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white group-hover:bg-blue-700 transition-all transform group-hover:scale-110">
                        <i className="fab fa-instagram"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 group-hover:text-blue-600">Instagram</p>
                        <p className="text-gray-600 text-sm">@rezzafa_</p>
                      </div>
                    </a>

                    <a href="https://linkedin.com/in/rezzafa" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white group-hover:bg-blue-700 transition-all transform group-hover:scale-110">
                        <i className="fab fa-linkedin"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 group-hover:text-blue-600">LinkedIn</p>
                        <p className="text-gray-600 text-sm">rezzafa</p>
                      </div>
                    </a>

                    <a href="https://rezzafa.wordpress.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white group-hover:bg-blue-700 transition-all transform group-hover:scale-110">
                        <i className="fab fa-wordpress"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 group-hover:text-blue-600">Blog</p>
                        <p className="text-gray-600 text-sm">rezzafa.wordpress.com</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-8 shadow-lg text-white">
                  <h4 className="text-xl font-bold mb-4">Response Time</h4>
                  <p className="text-blue-100 mb-4">I usually respond to messages within 24 hours. Looking forward to connecting with you!</p>
                  <div className="flex items-center gap-2 text-blue-100">
                    <i className="fas fa-check-circle"></i>
                    <span>Available for collaborations and opportunities</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                  <span className="font-bold">R</span>
                </div>
                <span className="text-xl font-bold text-white">RAFAHL</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">Tech enthusiast, digital creator, and organizational leader passionate about innovation and meaningful impact.</p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Home</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> About</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Projects</a></li>
                <li><a href="#writing" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Writing</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Contact</a></li>
              </ul>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-white mb-6">Social Media</h4>
              <ul className="space-y-3">
                <li><a href="https://instagram.com/rezzafa_" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fab fa-instagram"></i> Instagram</a></li>
                <li><a href="https://linkedin.com/in/rezzafa" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fab fa-linkedin"></i> LinkedIn</a></li>
                <li><a href="https://rezzafa.wordpress.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fab fa-wordpress"></i> Blog</a></li>
                <li><a href="mailto:masrezzapkj@gmail.com" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"><i className="fas fa-envelope"></i> Email</a></li>
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-white mb-6">Get In Touch</h4>
              <ul className="space-y-4">
                <li>
                  <p className="text-gray-400 text-sm"><span className="text-blue-400 font-semibold">Email:</span> masrezzapkj@gmail.com</p>
                </li>
                <li>
                  <p className="text-gray-400 text-sm"><span className="text-blue-400 font-semibold">Location:</span> Surakarta, Indonesia</p>
                </li>
                <li>
                  <p className="text-gray-400 text-sm"><span className="text-blue-400 font-semibold">Response:</span> Within 24 hours</p>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 my-12"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <motion.p
              className="text-gray-400 text-sm text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              &copy; 2026 Rezza Fahlevi. All rights reserved. Crafted with <span className="text-red-500"></span> using Next.js, Tailwind CSS, and Framer Motion.
            </motion.p>

            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <a href="#home" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                <i className="fas fa-arrow-up"></i>
              </a>
              <a href="https://instagram.com/rezzafa_" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://linkedin.com/in/rezzafa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                <i className="fab fa-linkedin"></i>
              </a>
            </motion.div>
          </div>
        </div>
      </footer>
    </main>
  );
}