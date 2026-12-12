document.querySelectorAll<HTMLPreElement>("pre:not([data-output])").forEach((block) => {
  const command = block.textContent.trim();
  if (!/^(agit |brew |git |tar |source |\.\/)/.test(command)) return;
  const button = document.createElement("button");
  button.className = "copy";
  button.textContent = "Copy";
  button.setAttribute("aria-live", "polite");
  const wrap = document.createElement("div");
  wrap.className = "command";
  block.before(wrap);
  wrap.append(block, button);
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command);
      button.textContent = "Copied";
    } catch {
      window.getSelection()?.selectAllChildren(block);
      button.textContent = "Selected";
    }
    setTimeout(() => (button.textContent = "Copy"), 2000);
  });
});
document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((other) => {
      if (other !== video) other.pause();
    });
  });
  const panel = video.closest("details");
  panel?.addEventListener("toggle", () => {
    if (!panel.open) video.pause();
  });
});
const menu = document.querySelector<HTMLButtonElement>("#menu");
if (menu) {
  menu.hidden = false;
  menu.onclick = () =>
    menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
}
