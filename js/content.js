async function loadPageContent() {
  // 1. Diary Page
  const diaryContainer = document.getElementById("diary-list");
  if (diaryContainer) {
    const res = await fetch("data/diary.json");
    const entries = await res.json();
    const tagBar = document.getElementById("tag-bar");
    const tags = ["all", ...new Set(entries.flatMap(e => e.tags))];

    const renderDiary = (list) => {
      diaryContainer.innerHTML = list.map(e => `
        <article class="card">
          <div class="meta">${e.date} • ${e.tags.map(t => `#${t}`).join(" ")}</div>
          <h2>${e.title}</h2>
          ${e.content.map(p => `<p>${p}</p>`).join("")}
        </article>
      `).join("");
    };

    tagBar.innerHTML = tags.map((t, i) =>
      `<button class="tag-btn ${i === 0 ? 'active' : ''}" data-tag="${t}">#${t}</button>`
    ).join("");

    tagBar.addEventListener("click", (e) => {
      if (!e.target.matches(".tag-btn")) return;
      document.querySelectorAll(".tag-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      const tag = e.target.dataset.tag;
      renderDiary(tag === "all" ? entries : entries.filter(item => item.tags.includes(tag)));
    });

    renderDiary(entries);
  }

  // 2. Achievements Page
  const achContainer = document.getElementById("achievements-list");
  if (achContainer) {
    const res = await fetch("data/achievements.json");
    const items = await res.json();
    achContainer.innerHTML = items.map(item => `
      <article class="card">
        <div class="meta">${item.category} • ${item.date}</div>
        <h2>${item.title}</h2>
        ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
        <p>${item.description}</p>
      </article>
    `).join("");
  }

  // 3. Recommendations Page
  const recContainer = document.getElementById("recommendations-list");
  if (recContainer) {
    const res = await fetch("data/recommendations.json");
    const items = await res.json();
    recContainer.innerHTML = items.map(item => `
      <article class="card">
        <h2>${item.author}</h2>
        <div class="meta">${item.role} • ${item.date}</div>
        <blockquote>"${item.quote}"</blockquote>
        ${item.pdfLink ? `<p><a href="${item.pdfLink}" target="_blank">View Full Letter (PDF) →</a></p>` : ""}
      </article>
    `).join("");
  }
}

document.addEventListener("DOMContentLoaded", loadPageContent);