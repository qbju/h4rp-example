const copyButtons = document.querySelectorAll<HTMLButtonElement>("[data-copy]");

copyButtons.forEach((copyButton) => {
  const originalLabel = "コピー ⧉";

  copyButton.addEventListener("click", async () => {
    const value = copyButton.dataset.copy;
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      copyButton.textContent = "コピーしました ✓";
    } catch {
      copyButton.textContent = "コピーできません";
    }

    window.setTimeout(() => {
      copyButton.textContent = originalLabel;
    }, 1800);
  });
});

const revealTargets = document.querySelectorAll<HTMLElement>(".feature-card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach((target) => observer.observe(target));
}
