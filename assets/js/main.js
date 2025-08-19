function toggleSidebar() {
  const sidebar = document.querySelector(".mobile-sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  const body = document.body;

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");

  // Prevent body scroll when sidebar is open
  if (sidebar.classList.contains("active")) {
    body.style.overflow = "hidden";
  } else {
    body.style.overflow = "";
  }
}

// Close sidebar when clicking on a link
document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    toggleSidebar();
  });
});
