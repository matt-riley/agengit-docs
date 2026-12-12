const session = document.querySelector<HTMLElement>("#session")!;
const video = session.querySelector("video")!;
const size = session.querySelector<HTMLButtonElement>("#size")!;
const buttons = Array.from(session.querySelectorAll<HTMLButtonElement>("[data-time]"));
const message = session.querySelector("[role=status]")!;
let pending: number | undefined;
let request = 0;
function highlight() {
  const active = buttons.filter((b) => Number(b.dataset.time) <= video.currentTime + 1 / 30).at(-1);
  for (const b of buttons) b.setAttribute("aria-pressed", String(b === active));
}
function seek() {
  if (pending !== undefined && video.readyState >= 1) {
    video.currentTime = pending;
    pending = undefined;
  }
  highlight();
}
function expand(open: boolean) {
  if (open === session.classList.contains("wide")) return;
  session.classList.toggle("wide", open);
  size.textContent = open ? "Compact view" : "Expand video";
  size.setAttribute("aria-expanded", String(open));
  (matchMedia("(max-width:760px)").matches ? video : session).scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}
size.hidden = false;
size.onclick = () => expand(!session.classList.contains("wide"));
video.onloadedmetadata = seek;
video.onseeked = video.ontimeupdate = highlight;
video.onplay = () => expand(true);
video.onplaying = () => (message.textContent = "");
for (const b of buttons)
  b.onclick = async () => {
    const id = ++request;
    pending = Number(b.dataset.time);
    seek();
    try {
      await video.play();
    } catch {
      if (id === request) message.textContent = "Press play in the video to continue.";
    }
  };
