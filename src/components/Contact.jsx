function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">
          <p>
            📧 Email:
            <a href="mailto:pendyalaguruvishnu@gmail.com">
              {" "}pendyalaguruvishnu@gmail.com
            </a>
          </p>

          <p>
            📱 Phone:
            <a href="tel:8919978143">
              {" "}8919978143
            </a>
          </p>

          <p>
            💼 LinkedIn:
            <a
              href="https://www.linkedin.com/in/pendela-guru-vishnu/"
              target="_blank"
              rel="noreferrer"
            >
              {" "}View Profile
            </a>
          </p>

          <p>
            💻 GitHub:
            <a
              href="https://github.com/guruvishnu0501"
              target="_blank"
              rel="noreferrer"
            >
              {" "}guruvishnu0501
            </a>
          </p>
        </div>

        <div className="map-container">
          <iframe
            title="location"
            src="https://www.google.com/maps?q=Trivana+Living+Maisammaguda+Hyderabad&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </section>
  );
}

export default Contact;