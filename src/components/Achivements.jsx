
function Achievements() {
  const achievements = [
    {
      title: "🥉 3rd Place — Web-a-thon 2025",
      organization: "IoT Essence Community",
      description:
        "Secured 3rd place in Web-a-thon 2025 for developing innovative web-based solutions and demonstrating strong technical and problem-solving skills.",
      certificate: "#",
    },

    {
      title: "🏅 4th Place — 2F2H Hackathon 2025",
      organization: "GDSC SIT Pune",
      description:
        "Achieved 4th place in a highly competitive hackathon by designing and presenting a creative technology solution within a limited timeframe.",
      certificate: "https://drive.google.com/file/d/18TOldXZ72pFJ8S4MXxuwP6oFJRUlqROp/view?usp=sharing",
    },

    {
      title: "🤖 Agentic AI Hackathon Participant",
      organization: "Guinness World Record Event",
      description:
        "Participated in a 36-hour Agentic AI Hackathon, collaborating with teams to build AI-powered solutions as part of a Guinness World Record event.",
      certificate: "https://drive.google.com/file/d/13g81l7nymO_EzqwG1nPZD1YnijA5iK63/view?usp=sharing",
    },

    {
      title: "🚀 Technical Events & Hackathons",
      organization: "National & Inter-College Competitions",
      description:
        "Actively participated in multiple national-level and inter-college hackathons, coding competitions, and technical events to enhance technical expertise and teamwork skills.",
      certificate: "https://drive.google.com/file/d/1zMTMzOKTx9ZvuDpDqlwOwzeH9Vz341Xz/view?usp=sharing",
    },
  ];

  return (
    <section id="achievements" className="section">
      <h2>Achievements</h2>

      <div className="achievement-list">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <h3>{item.title}</h3>

            <h4>{item.organization}</h4>

            <p>{item.description}</p>

            <a
              href={item.certificate}
              target="_blank"
              rel="noreferrer"
              className="certificate-btn"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;