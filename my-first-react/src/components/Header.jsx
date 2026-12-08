function Header() {
  const name = 'Hafidz Al Munbaits'
  const tagline = 'Mahasiswa Sistem Informasi yang tertarik pada pengembangan web dan teknologi.'

  return (
    <header className="profile-header">
      <img
        className="profile-photo"
        src="/profile-photo.png"
        alt="Foto profil Hafidz Al Munbaits"
      />
      <div>
        <p className="eyebrow">Profil Mahasiswa</p>
        <h1>{name}</h1>
        <p className="tagline">{tagline}</p>
      </div>
    </header>
  )
}

export default Header
