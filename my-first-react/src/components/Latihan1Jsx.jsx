// Latihan 1: Dasar JSX
// Aturan: satu elemen pembungkus, semua tag ditutup, gunakan className.
function Latihan1Jsx() {
  return (
    // Fragment <>...</> sebagai pembungkus tanpa menambah elemen ke DOM
    <>
      <section className="card">
        <h2>1. Dasar JSX</h2>
        <p>Ini adalah komponen React pertama saya.</p>
        {/* Self-closing tag wajib ditutup dengan "/" */}
        <input type="text" placeholder="Ketik sesuatu..." />
        <br />
        <br />
        <div className="row">
          <span className="badge">className, bukan class</span>
        </div>
      </section>
    </>
  )
}

export default Latihan1Jsx