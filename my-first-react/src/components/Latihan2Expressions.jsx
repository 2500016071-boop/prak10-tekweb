// Latihan 2: JSX Expressions
// Sisipkan ekspresi JavaScript di dalam JSX dengan kurung kurawal {}.
function Latihan2Expressions() {
  const nama = 'Hafidz Al Munbaits'
  const tahun = new Date().getFullYear()

  return (
    <section className="card">
      <h2>2. JSX Expressions</h2>
      <h3>Halo, {nama}!</h3>
      <p>Tahun ini adalah {tahun}</p>
      <p>2 + 3 = {2 + 3}</p>
      <p>Nama dalam huruf besar: {nama.toUpperCase()}</p>
    </section>
  )
}

export default Latihan2Expressions