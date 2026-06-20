function Certifications() {
  const certifications = [
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      link: "https://www.credly.com/badges/7eda695c-74e4-4320-96e8-cc24878b2fc3/public_url"
    },
    {
      title: "Python for Data Science",
      issuer: "IBM",
      link: "https://www.credly.com/badges/32f72fc3-5794-4340-bc86-c4bec4a32759/public_url"
    },
    {
      title: "Introduction to Internet of Things",
      issuer: "NPTEL",
      link: "https://your-certificate-link"
    },
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      link: "https://www.credly.com/badges/ff8bd171-6ab1-4273-a93b-e93b802230aa/public_url"
    }
  ];

  return (
    <section id="certifications" className="section">
      <h2>Certifications</h2>

      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div className="certificate-card" key={index}>
            <h3>{cert.title}</h3>

            <p>{cert.issuer}</p>

            <a
              href={cert.link}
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

export default Certifications;