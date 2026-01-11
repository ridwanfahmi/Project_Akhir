async function login() {
  const res = await fetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
  localStorage.setItem("apiKey", data.apiKey);
  window.location.href = "songs.html";
  } else {
    alert(data.message || "Login gagal");
  }
}

async function register() {
  const res = await fetch("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem("apiKey", data.apiKey);

    const box = document.getElementById("apiKeyBox");
    const text = document.getElementById("apiKeyText");

    text.textContent = data.apiKey;
    box.style.display = "block";
  } else {
    alert(data.message || "Register gagal");
  }
}

function copyApiKey() {
  const key = document.getElementById("apiKeyText").textContent;
  navigator.clipboard.writeText(key);
  alert("API Key berhasil disalin");
}

