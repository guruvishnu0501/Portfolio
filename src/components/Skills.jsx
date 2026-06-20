function Skills() {
  const skills = [
    "Python",
    "Java",
    "MySQL",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Object-Oriented Programming",
    "Data Structures & Algorithms",
    "Problem Solving",
    "Git",
    "GitHub",
    "Visual Studio Code",
  ];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;