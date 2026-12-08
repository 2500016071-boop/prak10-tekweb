function About() {
  const skills = ['HTML & CSS', 'JavaScript', 'React', 'UI Design', 'Problem Solving']
  const isAvailableForWork = true

  return (
    <section className="profile-section" aria-labelledby="about-heading">
      <h2 className="section-heading" id="about-heading">Tentang Saya</h2>
      <p className="about-copy">
        Saya mahasiswa Sistem Informasi semester 3 yang senang mempelajari cara
        teknologi membantu memecahkan masalah sehari-hari. Saat ini saya sedang
        mengembangkan kemampuan membuat antarmuka web yang sederhana, responsif,
        dan mudah digunakan.
      </p>
      <p className={`availability${isAvailableForWork ? '' : ' unavailable'}`}>
        {isAvailableForWork ? 'Terbuka untuk kolaborasi dan kesempatan belajar' : 'Belum tersedia untuk kolaborasi'}
      </p>
      <h3 className="section-heading">Skills</h3>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default About
