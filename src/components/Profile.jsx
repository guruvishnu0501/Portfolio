import profilePic from "../assets/profile.jpg";
import resume from "../assets/resume.pdf";

function Profile() {
  return (
    <section id="profile" className="profile">

      <div className="profile-content">

        <p className="greeting">HELLO, I'M</p>

        <h1 className="name">
          Guru <span>Vishnu</span>
        </h1>

        <h2 className="role">
          Full Stack Developer & IoT Enthusiast
        </h2>

        <p className="description">
          Final Year B.Tech Computer Science and Engineering (IoT)
          student passionate about building scalable web applications,
          AI-powered solutions, and innovative IoT systems.
          Experienced in React.js, Node.js, MongoDB, Python, and Java.
          Active hackathon participant with a strong interest in
          software engineering and problem-solving.
        </p>

        <div className="buttons">
          <a href="#contact" className="btn primary-btn">
            Contact Me
          </a>

          <a
            href={resume}
            download
            className="btn secondary-btn"
          >
            Download Resume
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/guruvishnu0501"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/pendela-guru-vishnu/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </div>

      <div className="image-container">
        <img
          src={profilePic}
          alt="Guru Vishnu"
          className="profile-image"
        />
      </div>

    </section>
  );
}

export default Profile;