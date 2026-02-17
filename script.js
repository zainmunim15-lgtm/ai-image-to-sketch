async function generate(){
  const file = document.getElementById("image").files[0];
  if(!file) return alert("Upload gambar dulu");

  const loading = document.getElementById("loading");
  const result = document.getElementById("result");

  loading.style.display = "block";
  result.style.display = "none";

  const form = new FormData();
  form.append("image", file);

  const res = await fetch("https://backend-image-to-sktech.vercel.app/sketch", {
      method: "POST",
      body: form
    }
  );

  const data = await res.json();

  result.src = data.image;
  result.style.display = "block";
  loading.style.display = "none";
}