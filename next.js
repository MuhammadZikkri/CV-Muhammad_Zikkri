fetch("http://localhost:3000/api/cv")
  .then(res => res.json())
  .then(data => {
    document.getElementById("nama").innerText = data.nama;
    document.getElementById("foto").src = data.foto;
    document.getElementById("tentang").innerText = data.tentang;

    data.pendidikan.forEach(p => {
      let li = document.createElement("li");
      li.innerText = p;
      document.getElementById("pendidikan").appendChild(li);
    });

    data.keahlian.forEach(k => {
      let span = document.createElement("span");
      span.innerText = k;
      document.getElementById("keahlian").appendChild(span);
    });

    document.getElementById("kontak").innerText = data.kontak;
  });