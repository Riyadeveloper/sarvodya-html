// Gallery Data Array
const galleryData = [
  {
    id: 1,
    title: "Annual Day Celebration",
    description: "Students performing cultural dance",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
    category: "events",
    type: "photo",
    views: 234,
    date: "2 days ago",
  },
  {
    id: 2,
    title: "School Campus Tour",
    description: "Beautiful campus facilities",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600",
    category: "campus",
    type: "video",
    views: 567,
    date: "5 days ago",
  },
  {
    id: 3,
    title: "Classroom Learning",
    description: "Students engaged in studies",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
    category: "students",
    type: "photo",
    views: 189,
    date: "1 week ago",
  },
  {
    id: 4,
    title: "Science Fair Winner",
    description: "Student innovation showcase",
    image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=600",
    category: "competitions",
    type: "photo",
    views: 423,
    date: "1 week ago",
  },
  {
    id: 5,
    title: "Sports Day Event",
    description: "Annual athletics competition",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    category: "events",
    type: "video",
    views: 892,
    date: "2 weeks ago",
  },
  {
    id: 6,
    title: "School Library",
    description: "Well-equipped reading space",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    category: "campus",
    type: "photo",
    views: 156,
    date: "2 weeks ago",
  },
  {
    id: 7,
    title: "Graduation Day",
    description: "Proud graduating students",
    image: "https://images.unsplash.com/photo-1627556704302-624286467c65?w=600",
    category: "events",
    type: "photo",
    views: 1023,
    date: "3 weeks ago",
  },
  {
    id: 8,
    title: "Debate Championship",
    description: "Inter-school debate finals",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600",
    category: "competitions",
    type: "video",
    views: 345,
    date: "3 weeks ago",
  },
  {
    id: 9,
    title: "Art Exhibition",
    description: "Student artwork display",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600",
    category: "students",
    type: "photo",
    views: 278,
    date: "1 month ago",
  },
  {
    id: 10,
    title: "Computer Lab",
    description: "Modern computer facility",
    image: "https://images.unsplash.com/photo-1562113530-57ba467cea38?w=600",
    category: "campus",
    type: "video",
    views: 412,
    date: "1 month ago",
  },
  {
    id: 11,
    title: "Music Performance",
    description: "Annual music concert",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
    category: "events",
    type: "photo",
    views: 567,
    date: "1 month ago",
  },
  {
    id: 12,
    title: "Quiz Competition",
    description: "Inter-school quiz finals",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600",
    category: "competitions",
    type: "photo",
    views: 289,
    date: "1 month ago",
  },
  {
    id: 13,
    title: "Independence Day",
    description: "Flag hoisting ceremony",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
    category: "events",
    type: "photo",
    views: 934,
    date: "2 months ago",
  },
  {
    id: 14,
    title: "International Yoga Day",
    description: "Students practicing yoga",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600",
    category: "students",
    type: "video",
    views: 456,
    date: "2 months ago",
  },
  {
    id: 15,
    title: "Dance Competition",
    description: "Inter-school dance contest",
    image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600",
    category: "competitions",
    type: "photo",
    views: 678,
    date: "2 months ago",
  },
  {
    id: 16,
    title: "School Playground",
    description: "Sports facilities",
    image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600",
    category: "campus",
    type: "photo",
    views: 234,
    date: "3 months ago",
  },
  {
    id: 17,
    title: "Teacher's Day",
    description: "Celebrating our educators",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600",
    category: "events",
    type: "photo",
    views: 789,
    date: "3 months ago",
  },
  {
    id: 18,
    title: "Science Lab Experiments",
    description: "Hands-on learning experience",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600",
    category: "students",
    type: "video",
    views: 345,
    date: "3 months ago",
  },
  {
    id: 19,
    title: "Chess Tournament",
    description: "Strategic minds at work",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600",
    category: "competitions",
    type: "photo",
    views: 167,
    date: "4 months ago",
  },
  {
    id: 20,
    title: "School Assembly",
    description: "Morning prayer and activities",
    image: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=600",
    category: "campus",
    type: "video",
    views: 523,
    date: "4 months ago",
  },
];

// Gallery App
document.addEventListener("DOMContentLoaded", function () {
  const itemsPerPage = 8;
  let currentPage = 1;
  let currentFilter = "all";
  let filteredData = [...galleryData];

  // DOM Elements
  const galleryGrid = document.getElementById("galleryGrid");
  const paginationContainer = document.querySelector(".pagination");
  const searchInput = document.getElementById("gallerySearch");
  const tabButtons = document.querySelectorAll(".tab-btn");

  // Initialize
  init();

  function init() {
    renderGallery();
    setupEventListeners();
  }

  // Render Gallery Items
  function renderGallery() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const itemsToShow = filteredData.slice(startIndex, endIndex);

    galleryGrid.innerHTML = itemsToShow
      .map(
        (item, index) => `
      <div class="col-sm-6 col-lg-3 gallery-item" data-category="${
        item.category
      }">
        <div class="gallery-card h-100" data-id="${item.id}">
          <div class="gallery-img-wrapper position-relative">
            <img
              src="${item.image}"
              alt="${item.title}"
              class="gallery-img"
            />
            <span class="gallery-badge ${
              item.type === "photo" ? "photo-badge" : "video-badge"
            }">
              ${
                item.type === "photo"
                  ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="me-1">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>`
                  : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="me-1">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>`
              }
              ${item.type === "photo" ? "Photo" : "Video"}
            </span>
          </div>
          <div class="gallery-content">
            <h5 class="gallery-title">${item.title}</h5>
            <p class="gallery-desc">${item.description}</p>
            <div class="d-flex justify-content-between align-items-center mt-2">
              <small class="view-stats">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="me-1">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                ${item.views} views
              </small>
              <small class="text-muted">${item.date}</small>
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    // Add animation
    setTimeout(() => {
      document.querySelectorAll(".gallery-item").forEach((item, index) => {
        setTimeout(() => {
          item.classList.add("show");
        }, index * 50);
      });
    }, 100);

    renderPagination();
    setupGalleryClickHandlers();
  }

  // Render Pagination
  function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    if (totalPages <= 1) {
      paginationContainer.innerHTML = "";
      return;
    }

    let paginationHTML = "";

    // Previous button
    paginationHTML += `
      <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
        <a class="page-link" href="#" data-page="${currentPage - 1}">‹</a>
      </li>
    `;

    // Page numbers
    const pageNumbers = getPageNumbers(currentPage, totalPages);
    pageNumbers.forEach((num) => {
      if (num === "...") {
        paginationHTML += `
          <li class="page-item disabled">
            <span class="page-link">...</span>
          </li>
        `;
      } else {
        paginationHTML += `
          <li class="page-item ${num === currentPage ? "active" : ""}">
            <a class="page-link" href="#" data-page="${num}">${num}</a>
          </li>
        `;
      }
    });

    // Next button
    paginationHTML += `
      <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
        <a class="page-link" href="#" data-page="${currentPage + 1}">›</a>
      </li>
    `;

    paginationContainer.innerHTML = paginationHTML;
    setupPaginationHandlers();
  }

  // Get page numbers to display
  function getPageNumbers(current, total) {
    const pages = [];
    const showPages = 5;

    if (total <= showPages + 2) {
      for (let i = 1; i <= total; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      let start = Math.max(2, current - Math.floor(showPages / 2));
      let end = Math.min(total - 1, start + showPages - 3);

      if (end === total - 1) {
        start = Math.max(2, end - showPages + 3);
      }

      if (start > 2) pages.push("...");

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < total - 1) pages.push("...");

      pages.push(total);
    }

    return pages;
  }

  // Filter Gallery
  function filterGallery(filter) {
    currentFilter = filter;
    currentPage = 1;

    if (filter === "all") {
      filteredData = [...galleryData];
    } else {
      filteredData = galleryData.filter((item) => item.category === filter);
    }

    // Apply search filter if active
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
      filteredData = filteredData.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm) ||
          item.description.toLowerCase().includes(searchTerm)
      );
    }

    renderGallery();
  }

  // Setup Event Listeners
  function setupEventListeners() {
    // Tab filters
    tabButtons.forEach((button) => {
      button.addEventListener("click", function () {
        tabButtons.forEach((btn) => btn.classList.remove("active"));
        this.classList.add("active");
        filterGallery(this.dataset.filter);
      });
    });

    // Search
    searchInput.addEventListener("input", function (e) {
      filterGallery(currentFilter);
    });
  }

  // Setup Pagination Handlers
  function setupPaginationHandlers() {
    document.querySelectorAll(".page-link").forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const page = parseInt(this.dataset.page);
        if (!isNaN(page) && page !== currentPage) {
          currentPage = page;
          renderGallery();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  // Setup Gallery Click Handlers for Lightbox
  function setupGalleryClickHandlers() {
    document.querySelectorAll(".gallery-img").forEach((img) => {
      img.addEventListener("click", function () {
        const card = this.closest(".gallery-card");
        const itemId = parseInt(card.dataset.id);
        const item = galleryData.find((g) => g.id === itemId);

        if (item) {
          const modal = new bootstrap.Modal(
            document.getElementById("galleryModal")
          );
          document.getElementById("modalImage").src = item.image;
          document.getElementById("galleryModalTitle").textContent = item.title;
          modal.show();
        }
      });
    });
  }
});
