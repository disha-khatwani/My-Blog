// Front-end behaviour for the modern /blogs and /blogs/create pages.
// Both blocks are guarded by element existence, so this one file is safe to
// load on either page.
(function () {
  "use strict";

  // ---- Live search filter (listing page) ----------------------------------
  const search = document.querySelector("[data-search]");
  if (search) {
    const cards = Array.from(document.querySelectorAll(".grid .amb-card"));
    const empty = document.querySelector("[data-empty]");

    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach((card) => {
        const text = (card.dataset.text || card.textContent).toLowerCase();
        const match = text.includes(q);
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });

      if (empty) empty.hidden = visible !== 0;
    });
  }

  // ---- Delete post (detail page) ------------------------------------------
  const del = document.querySelector("[data-delete]");
  if (del) {
    del.addEventListener("click", () => {
      fetch("/blogs/" + del.dataset.delete, { method: "DELETE" })
        .then((res) => res.json())
        .then((data) => (window.location.href = data.redirect))
        .catch((err) => console.log(err));
    });
  }

  // ---- Live word count (editor page) --------------------------------------
  const body = document.querySelector(".body-input");
  const counter = document.querySelector("[data-wordcount]");
  if (body && counter) {
    const update = () => {
      const words = body.value.trim().split(/\s+/).filter(Boolean).length;
      counter.textContent = words;
    };
    body.addEventListener("input", update);
    update();
  }
})();
