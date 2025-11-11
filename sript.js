function tampilkanDetail(jenis) {
  const detail = document.getElementById("detail-layanan");

  let isi = "";

  if (jenis === "dokter") {
    isi = `
        <h3>💊 Konsultasi Dokter</h3>
        <p>Layanan konsultasi dokter kami memberikan kemudahan bagi Anda untuk mendapatkan saran medis dari tenaga profesional, baik secara langsung maupun online. Kami memiliki berbagai jenis dokter yang siap membantu Anda sesuai kebutuhan kesehatan.</p>
        
        <h4>Jenis Konsultasi:</h4>
        <ul>
          <li><strong>Dokter Umum:</strong> Untuk keluhan ringan seperti demam, batuk, flu, atau pemeriksaan rutin.</li>
          <li><strong>Dokter Spesialis:</strong> Seperti Spesialis Anak, Jantung, Kulit, Kandungan, dan lainnya.</li>
          <li><strong>Konsultasi Online:</strong> Melalui video call atau chat dengan dokter pilihan Anda.</li>
        </ul>
  
        <h4>Manfaat Konsultasi:</h4>
        <ul>
          <li>Diagnosis cepat dan tepat.</li>
          <li>Dapatkan resep elektronik langsung dari dokter.</li>
          <li>Bisa dilakukan dari rumah tanpa antre.</li>
        </ul>
  
        <button onclick="alert('Terima kasih! Pendaftaran konsultasi akan segera tersedia.')">Daftar Konsultasi</button>
      `;
  } else if (jenis === "lab") {
    isi = `
        <h3>🧬 Pemeriksaan Laboratorium</h3>
        <p>Layanan laboratorium kami menyediakan pemeriksaan lengkap untuk memantau kondisi kesehatan Anda. Semua proses dilakukan dengan alat modern dan hasil yang cepat serta akurat.</p>
  
        <h4>Jenis Pemeriksaan:</h4>
        <ul>
          <li><strong>Pemeriksaan Darah Lengkap (CBC):</strong> Mengetahui kadar hemoglobin, leukosit, dan trombosit.</li>
          <li><strong>Tes Kolesterol & Gula Darah:</strong> Memantau risiko penyakit jantung dan diabetes.</li>
          <li><strong>Tes Urine:</strong> Untuk mendeteksi infeksi saluran kemih atau gangguan ginjal.</li>
          <li><strong>Pemeriksaan Feses:</strong> Untuk memeriksa masalah pencernaan.</li>
        </ul>
  
        <h4>Keunggulan Kami:</h4>
        <ul>
          <li>Hasil cepat — bisa diambil pada hari yang sama.</li>
          <li>Data hasil pemeriksaan dapat dikirim via email.</li>
          <li>Dilayani oleh tenaga analis laboratorium berpengalaman.</li>
        </ul>
  
        <button onclick="alert('Pendaftaran pemeriksaan lab akan segera tersedia!')">Daftar Pemeriksaan</button>
      `;
  } else if (jenis === "sehat") {
    isi = `
        <h3>🏃 Program Sehat</h3>
        <p>Program Sehat “Sehat Selalu” dirancang untuk membantu Anda menerapkan gaya hidup yang lebih baik, seimbang, dan berkelanjutan. Kami menyediakan panduan diet, latihan fisik, dan pendampingan kesehatan mental.</p>
  
        <h4>Program Unggulan:</h4>
        <ul>
          <li><strong>Program Diet Seimbang:</strong> Disusun oleh ahli gizi sesuai kebutuhan tubuh Anda.</li>
          <li><strong>Rencana Olahraga Pribadi:</strong> Dapatkan jadwal latihan ringan hingga intensif berdasarkan usia dan kondisi fisik.</li>
          <li><strong>Konseling Psikologi & Motivasi:</strong> Bantu menjaga kesehatan mental dan semangat hidup.</li>
        </ul>
  
        <h4>Manfaat Mengikuti Program:</h4>
        <ul>
          <li>Menurunkan risiko penyakit kronis (diabetes, hipertensi, obesitas).</li>
          <li>Menjaga kebugaran tubuh dan kestabilan emosi.</li>
          <li>Meningkatkan kualitas tidur dan energi harian.</li>
        </ul>
  
        <button onclick="alert('Pendaftaran program sehat akan segera tersedia!')">Ikuti Program</button>
      `;
  }

  detail.innerHTML = isi;
  detail.scrollIntoView({ behavior: "smooth" });
}
