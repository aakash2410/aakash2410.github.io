(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  // Light / dark. The inline script in <head> has already applied any stored
  // choice, so this only has to handle the toggle itself.
  const toggle = document.querySelector(".theme");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const root = document.documentElement;
      const dark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      store.set("theme", root.dataset.theme);
    });
  }

  // "2 yr 5 mo" for a role that is still running.
  const since = document.querySelector("em[data-since]");
  if (since) {
    const [y, m] = since.dataset.since.split("-").map(Number);
    const now = new Date();
    let months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
    if (months < 1) months = 1;
    const yrs = Math.floor(months / 12);
    const rem = months % 12;
    since.textContent = [yrs && `${yrs} yr`, rem && `${rem} mo`].filter(Boolean).join(" ");
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
