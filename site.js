const theme = document.getElementById("theme");
const root = document.documentElement;
theme.hidden = false;
theme.addEventListener("click", () => {
  const next = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("appearance", next);
  } catch {}
});

const clock = document.getElementById("wib-clock");
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
});
function tick() {
  const time = localTime.format(new Date());
  const [hours, minutes] = time.split(":").map(Number);
  clock.textContent = time + " WIB";
  root.style.setProperty("--hour", hours * 30 + minutes / 2 + "deg");
  root.style.setProperty("--minute", minutes * 6 + "deg");
}
tick();
setInterval(tick, 15000);

const copy = document.getElementById("copy-email");
const statusText = document.getElementById("copy-status");
let reset;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    const link = document.querySelector(".email a");
    try {
      await navigator.clipboard.writeText(link.textContent);
      statusText.textContent = "Email copied";
    } catch {
      window.getSelection()?.selectAllChildren(link);
      statusText.textContent = "Select and copy the address above";
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      statusText.textContent = "";
    }, 2400);
  });
}
