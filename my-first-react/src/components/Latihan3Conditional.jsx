// Latihan 3: Conditional Rendering
// Ubah nilai isLoggedIn menjadi false lalu lihat perubahannya di browser.
function Latihan3Conditional() {
  const isLoggedIn = true

  return (
    <section className="card">
      <h2>3. Conditional Rendering</h2>

      {/* Ternary operator: pilih salah satu dari dua tampilan */}
      {isLoggedIn ? (
        <h3>Selamat datang kembali!</h3>
      ) : (
        <h3>Silakan login.</h3>
      )}

      {/* && : tampilkan hanya jika kondisi true */}
      {isLoggedIn && <button>Logout</button>}

      <p>
        Status:{' '}
        <span className={isLoggedIn ? 'badge' : 'badge off'}>
          {isLoggedIn ? 'Online' : 'Offline'}
        </span>
      </p>
    </section>
  )
}

export default Latihan3Conditional