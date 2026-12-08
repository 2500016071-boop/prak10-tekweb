// Latihan 4: List Rendering
// Gunakan map() untuk mengubah array menjadi elemen JSX. Setiap item butuh key unik.
function Latihan4List() {
  const buah = ['Apel', 'Mangga', 'Jeruk', 'Durian']

  const mahasiswa = [
    { id: 1, nama: 'Budi', jurusan: 'Informatika' },
    { id: 2, nama: 'Siti', jurusan: 'Sistem Informasi' },
    { id: 3, nama: 'Andi', jurusan: 'Teknik Komputer' },
  ]

  return (
    <section className="card">
      <h2>4. List Rendering</h2>

      <h3>Array sederhana (key = index)</h3>
      <ul>
        {buah.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Array objek (key = id, lebih disarankan)</h3>
      <ul>
        {mahasiswa.map((mhs) => (
          <li key={mhs.id}>
            <strong>{mhs.nama}</strong> - {mhs.jurusan}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Latihan4List