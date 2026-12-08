// Tugas Mandiri: Profil mahasiswa
// Memakai expressions, conditional rendering, dan list rendering.
function Profil() {
  const nama = 'Hafidz Al Munbaits'
  const jurusan = 'Sistem Informasi'
  const semester = 3
  const hobi = ['Makan', 'Ngoding', 'Futsal']

  return (
    <section className="card">
      <h2>5. Tugas Mandiri: Profil</h2>
      <p>Nama: <strong>{nama}</strong></p>
      <p>Jurusan: {jurusan}</p>
      <p>Semester: {semester}</p>

      {/* Conditional rendering */}
      {semester >= 7 && <span className="badge">Mahasiswa Tingkat Akhir</span>}

      {/* List rendering */}
      <h3>Hobi</h3>
      <ul>
        {hobi.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Profil