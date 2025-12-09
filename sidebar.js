// sidebar.js
document.addEventListener("DOMContentLoaded", () => {
  const sidebarContainer = document.getElementById("sidebar-container");
  if (sidebarContainer) {
    fetch("student-sidebar.html")
      .then(res => res.text())
      .then(html => (sidebarContainer.innerHTML = html));
  }
});