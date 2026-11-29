document.addEventListener("DOMContentLoaded", () => {
  const navHTML = `
    <header class="site-header">
      <nav class="nav-container">
        <a href="index.html" class="logo">Rukhaiia</a>
        <div class="nav-links">
          <a href="index.html">Home</a>
          <a href="diary.html">Diary</a>
          <a href="achievements.html">Achievements</a>
          <a href="recommendations.html">Recommendations</a>
        </div>
      </nav>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <p>© ${new Date().getFullYear()} Rukhaiia • Built from scratch</p>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", navHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
});