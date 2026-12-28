const EMAIL = "mahim.mehta2025@gmail.com";

document.getElementById("current-year").textContent = String(new Date().getFullYear());

const copyBtn = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");
let resetTimer;

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyStatus.textContent = "Email copied to clipboard.";
    copyBtn.textContent = "Copied";
  } catch {
    const temp = document.createElement("textarea");
    temp.value = EMAIL;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.append(temp);
    temp.select();
    const ok = document.execCommand("copy");
    temp.remove();
    copyStatus.textContent = ok ? "Email copied to clipboard." : EMAIL;
    copyBtn.textContent = ok ? "Copied" : "Copy email";
  }
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => {
    copyBtn.textContent = "Copy email";
    copyStatus.textContent = "";
  }, 2200);
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const subject = `Portfolio message from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

fetch("https://github-contributions-api.jogruber.de/v4/MahimMehta05?y=last", {
  headers: { Accept: "application/json" }
})
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    if (!data || !Array.isArray(data.contributions)) return;
    const total = data.contributions.reduce((sum, day) => sum + (Number(day.count) || 0), 0);
    if (total > 0) {
      document.getElementById("github-count").textContent = total.toLocaleString();
    }
  })
  .catch(() => {});
