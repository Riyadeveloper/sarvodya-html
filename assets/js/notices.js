// Notices data array
const noticesData = [
  {
    id: 1,
    category: "urgent",
    badge: "Urgent",
    title: "Annual Examination Schedule 2024",
    date: "2024-03-15",
    content:
      "The annual examination schedule for classes I-XII has been released. Students are advised to check their respective exam dates and prepare accordingly.",
    pdfLink: "#",
  },
  {
    id: 2,
    category: "general",
    badge: "General",
    title: "Sports Day Celebration Notice",
    date: "2024-03-12",
    content:
      "Annual Sports Day will be celebrated on March 24, 2024. All students are required to participate in various sporting events and competitions.",
    pdfLink: "#",
  },
  {
    id: 3,
    category: "academic",
    badge: "Academic",
    title: "Parent-Teacher Meeting Schedule",
    date: "2024-03-10",
    content:
      "Parent-Teacher meeting for discussion of student progress will be held on March 30, 2024. All parents are requested to attend.",
    pdfLink: "#",
  },
  {
    id: 4,
    category: "holiday",
    badge: "Holiday",
    title: "Holi Festival Holiday Notice",
    date: "2024-03-08",
    content:
      "School will remain closed on March 14, 2024 on account of Holi festival. Regular classes will resume from March 15, 2024.",
    pdfLink: "#",
  },
  {
    id: 5,
    category: "fee",
    badge: "Fee",
    title: "Fee Payment Deadline Extension",
    date: "2024-03-05",
    content:
      "The deadline for fee payment has been extended till March 30, 2024. Late fee charges will be applicable after the deadline.",
    pdfLink: "#",
  },
  {
    id: 6,
    category: "academic",
    badge: "Academic",
    title: "New Admission Process 2024-25",
    date: "2024-03-01",
    content:
      "Admission process for the academic year 2024-25 has commenced. Interested candidates can download the application form and submit before the deadline.",
    pdfLink: "#",
  },
  {
    id: 7,
    category: "event",
    badge: "Event",
    title: "Science Exhibition 2024",
    date: "2024-02-28",
    content:
      "Annual Science Exhibition will be held on April 15, 2024. Students from classes VI-XII are invited to participate and showcase their projects.",
    pdfLink: "#",
  },
  {
    id: 8,
    category: "general",
    badge: "General",
    title: "Bus Route Changes - Effective March 2024",
    date: "2024-02-25",
    content:
      "There will be changes in school bus routes effective from March 1, 2024. Parents are requested to check the updated route chart.",
    pdfLink: "#",
  },
  {
    id: 9,
    category: "urgent",
    badge: "Urgent",
    title: "COVID-19 Safety Guidelines Update",
    date: "2024-02-20",
    content:
      "Updated COVID-19 safety guidelines have been issued. All students and staff must follow the new protocols for a safe learning environment.",
    pdfLink: "#",
  },
  {
    id: 10,
    category: "academic",
    badge: "Academic",
    title: "Mid-Term Result Declaration",
    date: "2024-02-15",
    content:
      "Mid-term examination results for all classes will be declared on February 20, 2024. Students can collect their report cards from respective class teachers.",
    pdfLink: "#",
  },
];

// Global variables
let filteredNotices = [...noticesData];
let currentPage = 1;
const noticesPerPage = 8;

// Create notice card HTML
function createNoticeCard(notice) {
  const formattedDate = new Date(notice.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
        <div class="notice-card" data-category="${notice.category}" data-date="${notice.date}">
            <span class="notice-badge badge-${notice.category}">${notice.badge}</span>
            <h3 class="notice-title">${notice.title}</h3>
            <div class="notice-date">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                ${formattedDate}
            </div>
            <p class="notice-content">${notice.content}</p>
            <div class="notice-actions">
                <button class="btn btn-download" onclick="downloadPDF('${notice.pdfLink}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Download PDF
                </button>
                <button class="btn btn-view" onclick="viewDetails(${notice.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    View Details
                </button>
            </div>
        </div>
    `;
}

// Apply filters
function applyFilters() {
  const category = document.getElementById("categoryFilter").value;
  const month = document.getElementById("monthFilter").value;
  const searchTerm = document
    .getElementById("searchFilter")
    .value.toLowerCase();

  filteredNotices = noticesData.filter((notice) => {
    const matchCategory = !category || notice.category === category;
    const noticeDate = new Date(notice.date);
    const matchMonth = !month || noticeDate.getMonth() + 1 == month;
    const matchSearch =
      !searchTerm ||
      notice.title.toLowerCase().includes(searchTerm) ||
      notice.content.toLowerCase().includes(searchTerm);

    return matchCategory && matchMonth && matchSearch;
  });

  currentPage = 1;
  displayNotices();
  updateResultCount();
}

// Reset filters
function resetFilters() {
  document.getElementById("categoryFilter").value = "";
  document.getElementById("monthFilter").value = "";
  document.getElementById("searchFilter").value = "";
  document.getElementById("sortFilter").value = "newest";

  filteredNotices = [...noticesData];
  currentPage = 1;
  displayNotices();
  updateResultCount();
}

// Sort notices
function sortNotices() {
  const sortBy = document.getElementById("sortFilter").value;

  switch (sortBy) {
    case "newest":
      filteredNotices.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case "oldest":
      filteredNotices.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case "title":
      filteredNotices.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "category":
      filteredNotices.sort((a, b) => a.category.localeCompare(b.category));
      break;
  }

  displayNotices();
}

// Display notices with pagination
function displayNotices() {
  const container = document.getElementById("noticesContainer");
  const noResults = document.getElementById("noResults");

  if (filteredNotices.length === 0) {
    container.style.display = "none";
    noResults.style.display = "block";
    document.getElementById("pagination").parentElement.style.display = "none";
    return;
  }

  container.style.display = "block";
  noResults.style.display = "none";
  document.getElementById("pagination").parentElement.style.display = "flex";

  // Calculate pagination
  const startIndex = (currentPage - 1) * noticesPerPage;
  const endIndex = startIndex + noticesPerPage;
  const paginatedNotices = filteredNotices.slice(startIndex, endIndex);

  // Display notices
  container.innerHTML = paginatedNotices
    .map((notice) => createNoticeCard(notice))
    .join("");

  updatePagination();
}

// Update pagination
function updatePagination() {
  const totalPages = Math.ceil(filteredNotices.length / noticesPerPage);
  const pagination = document.getElementById("pagination");

  let paginationHTML = "";

  // Previous button
  paginationHTML += `
        <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
            <a class="page-link" href="#" onclick="changePage(${
              currentPage - 1
            })">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </a>
        </li>
    `;

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    paginationHTML += `
            <li class="page-item ${i === currentPage ? "active" : ""}">
                <a class="page-link" href="#" onclick="changePage(${i})">${i}</a>
            </li>
        `;
  }

  // Next button
  paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
            <a class="page-link" href="#" onclick="changePage(${
              currentPage + 1
            })">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </a>
        </li>
    `;

  pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
  const totalPages = Math.ceil(filteredNotices.length / noticesPerPage);
  if (page < 1 || page > totalPages) return;

  currentPage = page;
  displayNotices();

  // Scroll to top of notices section
  document
    .querySelector(".notices-section")
    .scrollIntoView({ behavior: "smooth" });
}

// Update result count
function updateResultCount() {
  document.getElementById("resultCount").textContent = filteredNotices.length;
}

// Download PDF (placeholder function)
function downloadPDF(link) {
  alert("PDF download functionality would be implemented here");
  // window.open(link, '_blank');
}

// View details (placeholder function)
function viewDetails(noticeId) {
  alert(`View details for notice ID: ${noticeId}`);
  // window.location.href = `/notice-details.html?id=${noticeId}`;
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Sort by newest first initially
  filteredNotices.sort((a, b) => new Date(b.date) - new Date(a.date));
  displayNotices();
  updateResultCount();

  // Add enter key support for search
  document
    .getElementById("searchFilter")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        applyFilters();
      }
    });
});

// Prevent default link behavior for pagination
document.addEventListener("click", function (e) {
  if (e.target.matches(".page-link")) {
    e.preventDefault();
  }
});
