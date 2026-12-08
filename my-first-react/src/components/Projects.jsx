function Projects() {
  const projects = [
    {
      id: 'profile-page',
      title: 'Halaman Profil Pribadi',
      category: 'Frontend',
      description: 'Halaman profil responsif yang dibangun sebagai latihan komponen dan JSX.',
      technologies: ['React', 'CSS'],
    },
    {
      id: 'campus-info',
      title: 'Katalog Informasi Kampus',
      category: 'UI Concept',
      description: 'Konsep antarmuka untuk membantu mahasiswa menemukan informasi kampus.',
      technologies: ['HTML', 'CSS'],
    },
    {
      id: 'task-tracker',
      title: 'Aplikasi Daftar Tugas',
      category: 'JavaScript',
      description: 'Prototipe pencatat tugas kuliah dengan daftar kegiatan yang terorganisasi.',
      technologies: ['JavaScript', 'UI Design'],
    },
  ]

  return (
    <section className="profile-section" aria-labelledby="projects-heading">
      <h2 className="section-heading" id="projects-heading">Proyek & Karya</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span className="project-tag" key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
