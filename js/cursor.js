/* AI Assistance: ChatGPT provided JavaScript concept
   explanations, step-by-step guidance, code examples,
   and troubleshooting. I wrote, integrated, and tested
   the JavaScript with this assistance. */
const cursor = document.getElementById("pokeball-cursor");
const glow = document.getElementById("cursor-glow");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
// AI Assistance: ChatGPT provided guidance on restoring
// the custom cursor position between page navigations.
if (cursor && glow && !prefersReducedMotion.matches) {
    try {
        const savedX = sessionStorage.getItem("cursorX");
        const savedY = sessionStorage.getItem("cursorY");

        if (savedX !== null && savedY !== null) {
            cursor.style.left = savedX + "px";
            cursor.style.top = savedY + "px";

            glow.style.left = savedX + "px";
            glow.style.top = savedY + "px";
        }
    } catch {
        // Ignore errors if sessionStorage is not available.
    }

    document.body.classList.add("custom-cursor-active");
}
prefersReducedMotion.addEventListener("change", (event) => {
    document.body.classList.toggle("custom-cursor-active", !event.matches && Boolean(cursor && glow));
});
document.addEventListener("mousemove", (event) => {
    if (prefersReducedMotion.matches || !cursor || !glow) {
        return;
    }
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    // AI Assistance: ChatGPT provided cursor position persistence guidance.
    try {
        sessionStorage.setItem("cursorX", mouseX);
        sessionStorage.setItem("cursorY", mouseY);
    }catch {
        // Ignore errors if sessionStorage is not available
    }
    const offsetX = Math.random() * 40 - 20;
    const offsetY = Math.random() * 40 - 20;
    const sparkle = document.createElement("div");
    const isClickable = event.target.closest("a, button");
    sparkle.className = "cursor-sparkle";
    sparkle.style.backgroundColor = Math.random() < 0.5 ? "#22b8cf" : "#a855f7"; 

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";

    glow.style.left = mouseX + "px";
    glow.style.top = mouseY + "px";

    cursor.classList.toggle("active", Boolean(isClickable));
    glow.classList.toggle("active", Boolean(isClickable));
    
    sparkle.style.left = (mouseX + offsetX) + "px";
    sparkle.style.top = (mouseY + offsetY) + "px";
    document.body.appendChild(sparkle);

    sparkle.addEventListener("animationend", () => {
        sparkle.remove();
    });
    
});
