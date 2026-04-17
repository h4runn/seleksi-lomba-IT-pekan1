import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
      { nama: 'Tariq', nilaiUjian: 85 },
      { nama: 'Ziyad', nilaiUjian: 60 },
      { nama: 'Aisyah', nilaiUjian: 92 },
      { nama: 'Fulan', nilaiUjian: 70 },
      { nama: 'Khadijah', nilaiUjian: 88 }
  ];

  // tugas 1
  const pesertaLulus = calonPeserta.filter(
    siswa => siswa.nilaiUjian >= 80
  );
  console.log(pesertaLulus);

  // tugas 2
  const daftarNamaLulus = pesertaLulus.map(siswa => siswa.nama)
  console.log(daftarNamaLulus)



  return (
    <>
      <div>
        <h2>Tugas Hari Jum'at</h2>

        <h2>Daftar Nilai Anak Yang Lulus </h2>
        <ul>
          {pesertaLulus.map((siswa, index) => (
            <li>{siswa.nama} - {siswa.nilaiUjian}</li>
          ))}
        </ul>
        
      </div>
    </>
  )
}

export default App
