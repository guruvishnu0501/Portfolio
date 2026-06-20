function Projects() {
  const projects = [
    {
      title: "Music Recommendation System using Facial Expressions",
      tech: "Python • Computer Vision • Machine Learning",
      description:
        "Developed a real-time facial emotion recognition system that detects user emotions using computer vision and machine learning techniques. The system dynamically recommends music based on detected emotions, creating a personalized listening experience.",
    },

    {
      title: "AI-based Personalized Learning Platform",
      tech: "Python • Machine Learning • Web Development",
      description:
        "Built an intelligent learning platform that delivers personalized study recommendations by analyzing user performance. Integrated adaptive learning paths, quizzes, and progress tracking to improve learning outcomes and engagement.",
    },

    {
      title: "Flood Detection & Management System",
      tech: "ESP32 • MQTT • IoT • Cloud",
      description:
        "Designed and implemented a real-time flood monitoring system using ESP32 and IoT technologies. Sensor data is transmitted through MQTT, visualized on cloud dashboards, and used to trigger automated alerts for early disaster prevention.",
    },
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <span className="tech-stack">
              {project.tech}
            </span>

            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;