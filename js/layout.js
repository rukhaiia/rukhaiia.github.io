document.addEventListener("DOMContentLoaded", () => {
  const sidebarHTML = `
    <aside class="sidebar">
      <div class="sidebar-top">
        <a href="index.html" class="logo">Rukhaiia</a>
        <p class="tagline">CS • Algorithms • Robotics</p>
        <nav class="nav-links">
          <a href="index.html">Home</a>
          <a href="diary.html">Diary</a>
          <a href="achievements.html">Achievements</a>
          <a href="recommendations.html">Recommendations</a>
        </nav>
      </div>
      <footer class="sidebar-footer">
        <p>© ${new Date().getFullYear()} Rukhaiia</p>
      </footer>
    </aside>
  `;

  // Wrap existing <main> inside a layout container
  const main = document.querySelector("main");
  const wrapper = document.createElement("div");
  wrapper.className = "layout";
  main.parentNode.insertBefore(wrapper, main);
  wrapper.appendChild(main);
  wrapper.insertAdjacentHTML("afterbegin", sidebarHTML);

  // Highlight active link
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
});