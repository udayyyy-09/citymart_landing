const copyStatus = document.getElementById("copy-status");
const copyButtons = document.querySelectorAll("[data-copy]");

for (const button of copyButtons) {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    const label = button.getAttribute("data-copy-label") || "text";
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      if (copyStatus) {
        copyStatus.textContent = `Copied ${label}: ${value}`;
      }
      const original = button.textContent;
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = original;
      }, 2000);
    } catch {
      if (copyStatus) {
        copyStatus.textContent = `Call ${value} directly.`;
      }
    }
  });
}
