const token = localStorage.getItem("token");
const apiKey = localStorage.getItem("apiKey");
let currentUserRole = null;

if (!token || !apiKey) {
  alert("Silakan login terlebih dahulu");
  window.location.href = "login.html";
}

const songList = document.getElementById("songList");

/* ================= USER INFO & ROLE ================= */
function loadUserInfo() {
  fetch("/auth/me", {
    headers: {
      Authorization: "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(user => {
      currentUserRole = user.role;
      const badge = document.getElementById("roleBadge");
      badge.textContent = user.role.toUpperCase();
      badge.className = "badge " + user.role;

      // Display API Key
      const apiKeyDisplay = document.getElementById("apiKeyDisplay");
      if (apiKeyDisplay && user.apiKey) {
        apiKeyDisplay.textContent = "API Key: " + user.apiKey;
      }

      // 🔥 TAMPILKAN ADMIN PANEL JIKA ADMIN
      if (user.role === "admin") {
        document.getElementById("adminPanel").style.display = "block";
      }

      // Load songs after we know the role
      loadSongs();
    })
    .catch(() => {
      alert("Gagal memuat user");
    });
}

/* ================= LOAD SONGS ================= */
function loadSongs(keyword = "") {
  let url = "/songs";
  if (keyword) url += "?q=" + encodeURIComponent(keyword);

  fetch(url, {
    headers: {
      Authorization: "Bearer " + token,
      "x-api-key": apiKey
    }
  })
    .then(res => res.json())
    .then(result => {
      songList.innerHTML = "";

      result.data.forEach(song => {
        const card = document.createElement("div");
        card.className = "song-card";

        // Check global currentUserRole
        const isAdmin = currentUserRole === "admin";

        card.innerHTML = `
          <h4>${song.title}</h4>
          <p>${song.artist}</p>

          ${isAdmin ? `
            <div class="admin-actions">
              <button onclick="openEdit(${song.id}, '${song.title}', '${song.artist}')">Edit</button>
              <button onclick="deleteSong(${song.id})">Hapus</button>
            </div>
          ` : ""}
        `;

        songList.appendChild(card);
      });
    });
}


/* ================= SEARCH ================= */
function searchSongs() {
  const keyword = document.getElementById("searchInput").value;
  loadSongs(keyword);
}

/* ================= LOGOUT ================= */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

/* ================= ADMIN CREATE SONG ================= */
function addSong() {
  const title = document.getElementById("songTitle").value;
  const artist = document.getElementById("songArtist").value;

  if (!title || !artist) {
    alert("Judul dan artis wajib diisi");
    return;
  }

  fetch("/admin/songs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ title, artist })
  })
    .then(res => {
      if (!res.ok) throw new Error("Gagal menambah lagu");
      document.getElementById("songTitle").value = "";
      document.getElementById("songArtist").value = "";
      loadSongs();
    })
    .catch(err => alert(err.message));
}

/* ================= ADMIN SYNC LAST.FM ================= */
function syncLastFm() {
  if (!confirm("Ambil data lagu populer dari Last.fm?")) return;

  const btn = event.target;
  const originalText = btn.textContent;
  btn.textContent = "Syncing...";
  btn.disabled = true;

  fetch("/admin/songs/sync", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(data => {
      if (data.message) alert(data.message);
      loadSongs();
    })
    .catch(err => {
      alert("Gagal sync: " + err.message);
    })
    .finally(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    });
}

/* ================= ADMIN EDIT SONG ================= */
function openEdit(id, title, artist) {
  document.getElementById("editId").value = id;
  document.getElementById("editTitle").value = title;
  document.getElementById("editArtist").value = artist;
  document.getElementById("editModal").style.display = "flex";
}

function closeEdit() {
  document.getElementById("editModal").style.display = "none";
}

function updateSong() {
  const id = document.getElementById("editId").value;
  const title = document.getElementById("editTitle").value;
  const artist = document.getElementById("editArtist").value;

  fetch(`/admin/songs/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ title, artist })
  })
    .then(res => {
      if (!res.ok) throw new Error("Gagal update lagu");
      closeEdit();
      loadSongs();
    })
    .catch(err => alert(err.message));
}

/* ================= ADMIN DELETE SONG ================= */
function deleteSong(id) {
  if (!confirm("Yakin hapus lagu ini?")) return;

  fetch(`/admin/songs/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token
    }
  })
    .then(res => {
      if (!res.ok) throw new Error("Gagal hapus lagu");
      loadSongs();
    })
    .catch(err => alert(err.message));
}


/* ================= INIT ================= */
loadUserInfo();
// loadSongs() called inside loadUserInfo
