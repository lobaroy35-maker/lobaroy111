import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const content = {
    uz: {
      role: "Frontend Developer • React Enthusiast",
      aboutTitle: "Men haqimda",
      about:
        "Men zamonaviy, tezkor va responsive web saytlar yarataman. React, UI/UX va animatsiyalar bilan ishlashni yaxshi ko‘raman.",
      projects: "Loyihalar",
      contact: "Bog'lanish",
    },
    ru: {
      role: "Frontend разработчик • React",
      aboutTitle: "Обо мне",
      about:
        "Я создаю современные и адаптивные веб-сайты, работаю с React, UI/UX и анимациями.",
      projects: "Проекты",
      contact: "Связаться",
    },
    en: {
      role: "Frontend Developer • React Enthusiast",
      aboutTitle: "About me",
      about:
        "I build modern, fast and fully responsive websites using React, UI/UX and animations.",
      projects: "Projects",
      contact: "Contact",
    },
  };

  const heroImages = [
    "https://images.unsplash.com/photo-1612831455541-3f8a4c7f12d7?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1609942049396-3c0b7f30872b?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
  ];

  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("uz");
  const [heroIndex, setHeroIndex] = useState(0);
  const t = content[lang];

  useEffect(() => {
    document.body.style.background = theme === "dark" ? "#111" : "#f0f0f0";
    document.body.style.color = theme === "dark" ? "#fff" : "#0f172a";
    document.body.style.fontFamily = "Arial, Helvetica, sans-serif";
    document.body.style.transition = "0.6s";
  }, [theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const container = { maxWidth: "1200px", margin: "auto", padding: "20px", zIndex: 2, position: "relative" };
  const header = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
    background: theme === "dark" ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.4)",
    padding: "10px 20px",
    borderRadius: "20px",
    backdropFilter: "blur(12px)",
  };
  const button = {
    padding: "10px 22px",
    borderRadius: "14px",
    border: "none",
    cursor: "pointer",
    background: "#6366f1",
    color: "white",
    fontSize: "14px",
    margin: "0 5px",
    transition: "0.3s",
    fontWeight: "bold",
  };
  const hero = { height: "500px", borderRadius: "30px", overflow: "hidden", position: "relative", marginBottom: "60px", perspective: "1000px" };
  const heroImageStyle = { width: "100%", height: "100%", objectFit: "cover", borderRadius: "30px", filter: theme === "dark" ? "brightness(0.75)" : "brightness(1)" };

  const card = {
    background: theme === "dark" ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.55)",
    padding: "20px",
    borderRadius: "20px",
    marginTop: "20px",
    boxShadow: theme === "dark" ? "0 20px 50px rgba(0,0,0,0.7)" : "0 15px 40px rgba(0,0,0,0.2)",
    backdropFilter: "blur(12px)",
    transition: "0.3s",
    cursor: "pointer",
    overflow: "hidden",
  };

  const projectsGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "20px", marginTop: "20px" };

  const projects = [
  { title: "Portfolio Site", img: "https://www.texnoman.uz/uploads/blogs/1641ba6d4de4119fe4a134a5fa869c2e.jpg" }, // Rasm1
  { title: "E-Commerce", img: "https://static1.tgstat.ru/channels/_0/3a/3a62b2ee46b08a0ab926a9b394e72870.jpg" }, // Rasm2
  { title: "Blog Platform", img: heroImages[2], link: "https://github.com/yourusername/blog" },
];


  const particleStyle = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, overflow: "hidden", pointerEvents: "none" };
  const particle = Array.from({ length: 80 }, (_, i) => (
    <motion.div
      key={i}
      style={{
        position: "absolute",
        width: Math.random() * 10 + 5,
        height: Math.random() * 10 + 5,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.6)",
        top: Math.random() * 100 + "%",
        left: Math.random() * 100 + "%",
      }}
      animate={{ y: ["0%", "100%"], x: [0, 30, -30, 0] }}
      transition={{ repeat: Infinity, duration: Math.random() * 5 + 5, ease: "linear" }}
    />
  ));

  return (
    <>
      <div style={particleStyle}>{particle}</div>
      <div style={container}>
        <header style={header}>
          <h1 style={{ fontWeight: "bold", fontSize: "24px" }}>Lobaroy Qobulova</h1>
          <div style={{ display: "flex", gap: "10px" }}>
            <button style={button} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #ccc" }}>
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>
          </div>
        </header>

        {/* HERO */}
        <motion.div style={hero}>
          <AnimatePresence mode="wait">
            <motion.img
              key={heroIndex}
              src={heroImages[heroIndex]}
              alt="hero"
              style={heroImageStyle}
              initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
              animate={{ opacity: 1, scale: 1.05, rotate: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.2 }}
            />
          </AnimatePresence>
          <motion.div
            style={{ position: "absolute", bottom: "20px", left: "20px", color: "#fff", textShadow: "2px 2px 10px rgba(0,0,0,0.7)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h1 style={{ fontSize: "36px", fontWeight: "bold" }}>{t.role}</h1>
          </motion.div>
        </motion.div>

        {/* ABOUT */}
        <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={card}>
          <h2 style={{ fontSize: "32px", marginBottom: "10px" }}>{t.aboutTitle}</h2>
          <p style={{ fontSize: "16px", lineHeight: "1.6" }}>{t.about}</p>
        </motion.section>

        {/* PROJECTS */}
        <h2 style={{ marginTop: "50px", fontSize: "28px" }}>{t.projects}</h2>
        <div style={projectsGrid}>
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileHover={{ scale: 1.1, rotate: 2, boxShadow: "0 35px 90px rgba(0,0,0,0.9)" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              style={card}
              onClick={() => window.open(p.link, "_blank")}
            >
              <img src={p.img} alt={p.title} style={{ width: "100%", borderRadius: "16px", marginBottom: "10px" }} />
              <h3>{p.title}</h3>
              <p>Qisqacha loyiha tavsifi shu yerda.</p>
              <button style={button} onClick={() => window.open(p.link, "_blank")}>Ko‘rish</button>
            </motion.div>
          ))}
        </div>

        <footer style={{ textAlign: "center", marginTop: "60px", opacity: 0.85, fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}>
          © {new Date().getFullYear()} Lobaroy Qobulova
        </footer>
      </div>
    </>
  );
}
