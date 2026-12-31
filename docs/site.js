const projects = document.querySelector("details");
document.addEventListener("click", event => {
  if (!projects.contains(event.target) || event.target.closest(".menu a")) {
    projects.open = false;
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projects.open) {
    projects.open = false;
    projects.querySelector("summary").focus();
  }
});
document.addEventListener("focusin", event => {
  if (!projects.contains(event.target)) projects.open = false;
});

// Animate opacity so the full transcript remains readable by assistive technology
// and the dialog keeps its final dimensions throughout the replay.
function play(dialog) {
  stopReplay(dialog);
  const duration = Number(dialog.dataset.seconds) * 1000;
  const steps = dialog.querySelectorAll(".step");
  const interval = duration / steps.length;
  function reveal(element, delay) {
    element.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 1, delay, fill: "backwards"
    });
  }
  function stream(element, parts, start, length) {
    const spans = parts.map((part, i) => {
      const span = document.createElement("span");
      span.textContent = part;
      reveal(span, start + length * i / parts.length);
      return span;
    });
    element.replaceChildren(...spans);
  }
  steps.forEach((step, index) => {
    const start = interval * index;
    const command = step.querySelector("code");
    const reply = step.querySelector(".reply");
    reveal(step, start);
    stream(command, Array.from(command.textContent), start + interval * .05, interval * (reply ? .29 : .46));
    reveal(step.querySelector("samp"), start + interval * (reply ? .42 : .66));
    if (reply) {
      stream(reply, reply.textContent.match(/\S+\s*/g), start + interval * .46, interval * .29);
    }
  });
  const outcome = dialog.querySelector(".outcome");
  if (outcome) reveal(outcome, duration - interval * .19);
  dialog.querySelector(".timeline").animate(
    [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], duration
  );
}

function stopReplay(dialog) {
  for (const animation of dialog.getAnimations({ subtree: true })) animation.cancel();
}

for (const link of document.querySelectorAll("[data-preview]")) {
  const dialog = document.getElementById("preview-" + link.dataset.preview);
  if (!dialog?.showModal || !dialog.animate || !dialog.getAnimations) continue;
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) play(dialog);
  });
  dialog.querySelector(".replay").addEventListener("click", () => play(dialog));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => stopReplay(dialog));
}
