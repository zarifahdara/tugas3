// === Efek Navbar Aktif Berdasarkan Halaman ===
document.querySelectorAll("nav a").forEach((link) => {
  if (link.href === window.location.href) {
    link.classList.add("text-yellow-400");
  }
  link.addEventListener("click", () => {
    document
      .querySelectorAll("nav a")
      .forEach((a) => a.classList.remove("text-yellow-400"));
    link.classList.add("text-yellow-400");
  });
});

// === Efek Scroll Navbar ===
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 40) {
    nav.classList.add("bg-gray-900", "shadow-lg", "transition-all");
  } else {
    nav.classList.remove("bg-gray-900", "shadow-lg");
  }
});

// === Efek Mesin Tik di About Me ===
const typeTarget = document.querySelector(".box h2");
if (typeTarget) {
  const text = typeTarget.textContent;
  typeTarget.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      typeTarget.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }
  type();
}

// === Efek Hover di Daftar Hobby ===
document.querySelectorAll(".left-side ul li").forEach((item) => {
  item.addEventListener("mouseover", () => {
    item.style.color = "#8b5cf6";
    item.style.transform = "scale(1.1)";
    item.style.transition = "0.3s";
  });
  item.addEventListener("mouseout", () => {
    item.style.color = "#444";
    item.style.transform = "scale(1)";
  });
});

// === Lightbox Galeri ===
const galleryImages = document.querySelectorAll("table img");
if (galleryImages.length > 0) {
  const lightbox = document.createElement("div");
  lightbox.style.position = "fixed";
  lightbox.style.top = 0;
  lightbox.style.left = 0;
  lightbox.style.width = "100%";
  lightbox.style.height = "100%";
  lightbox.style.background = "rgba(0,0,0,0.8)";
  lightbox.style.display = "none";
  lightbox.style.alignItems = "center";
  lightbox.style.justifyContent = "center";
  lightbox.style.zIndex = "1000";
  document.body.appendChild(lightbox);

  const img = document.createElement("img");
  img.style.maxWidth = "80%";
  img.style.borderRadius = "12px";
  img.style.boxShadow = "0 0 25px white";
  lightbox.appendChild(img);

  galleryImages.forEach((image) => {
    image.style.cursor = "pointer";
    image.addEventListener("click", () => {
      img.src = image.src;
      lightbox.style.display = "flex";
      img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    });
  });

  lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
}

// === Efek Form Interaktif (Kontak) ===
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    if (!name) {
      alert("Isi nama dulu ya, biar aku tahu siapa kamu 😄");
      return;
    }

    alert(`Terima kasih ${name}! Pesanmu sudah terkirim 💌`);

    // Efek confetti
    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement("div");
      confetti.style.position = "fixed";
      confetti.style.top = Math.random() * window.innerHeight + "px";
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.width = "10px";
      confetti.style.height = "10px";
      confetti.style.borderRadius = "50%";
      confetti.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
      confetti.style.opacity = 0.9;
      confetti.style.transition = "transform 2s ease-out, opacity 2s";
      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.style.transform = `translateY(${
          window.innerHeight
        }px) rotate(${Math.random() * 720}deg)`;
        confetti.style.opacity = 0;
      }, 10);

      setTimeout(() => confetti.remove(), 2000);
    }

    form.reset();
  });
}

// === Tombol Dark Mode ===
const toggle = document.createElement("button");
toggle.textContent = "🌙";
toggle.style.position = "fixed";
toggle.style.bottom = "20px";
toggle.style.right = "20px";
toggle.style.padding = "12px";
toggle.style.borderRadius = "50%";
toggle.style.background = "#6b21a8";
toggle.style.color = "white";
toggle.style.fontSize = "20px";
toggle.style.cursor = "pointer";
toggle.style.boxShadow = "0 0 12px rgba(0,0,0,0.4)";
toggle.style.zIndex = "9999";
document.body.appendChild(toggle);

let dark = false;
toggle.addEventListener("click", () => {
  dark = !dark;
  document.body.style.transition = "0.5s";
  document.body.style.background = dark ? "#000000ff" : "#f9fafb";
  document.body.style.color = dark ? "#f9fafb" : "#111827";
  toggle.textContent = dark ? "☀️" : "🌙";

  // Animasi perubahan warna background
  document.body.animate(
    [
      { backgroundColor: dark ? "#f9fafb" : "#1f2937" },
      { backgroundColor: dark ? "#1f2937" : "#f9fafb" },
    ],
    { duration: 600, fill: "forwards" }
  );
});

// === Efek Scroll Reveal untuk Semua Section ===
window.addEventListener("scroll", () => {
  const reveals = document.querySelectorAll(
    ".main-container, section, .description, .box"
  );
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
      el.style.transition = "0.8s";
    } else {
      el.style.opacity = 0;
      el.style.transform = "translateY(40px)";
    }
  });
});

// === Efek Kursor Glow ===
const cursor = document.createElement("div");
cursor.style.position = "fixed";
cursor.style.width = "25px";
cursor.style.height = "25px";
cursor.style.borderRadius = "50%";
cursor.style.pointerEvents = "none";
cursor.style.background =
  "radial-gradient(circle, rgba(167,139,250,0.4), transparent)";
cursor.style.zIndex = "9999";
cursor.style.transition = "transform 0.1s linear";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate(${e.pageX - 12}px, ${e.pageY - 12}px)`;
});

// === Jam Real Time di Footer ===
const footer = document.querySelector("footer");
if (footer) {
  const clock = document.createElement("span");
  clock.className = "ml-2 font-semibold text-yellow-400";
  footer.appendChild(clock);
  setInterval(() => {
    const now = new Date();
    clock.textContent = `⏰ ${now.toLocaleTimeString()}`;
  }, 1000);
}
