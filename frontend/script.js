let currentUser = null;
let currentTutor = null;

const API_BASE = "/api";

function showMessage(message, type = "info") {
  const messageEl = document.getElementById("message");
  messageEl.textContent = message;
  messageEl.className = `message ${type}`;
  messageEl.classList.add("show");

  setTimeout(() => {
    messageEl.classList.remove("show");
  }, 3000);
}

function getAuthToken() {
  return localStorage.getItem("authToken");
}

function setAuthToken(token) {
  localStorage.setItem("authToken", token);
}

function removeAuthToken() {
  localStorage.removeItem("authToken");
}

function updateNavbar() {
  const loginLink = document.getElementById("loginLink");
  const registerLink = document.getElementById("registerLink");
  const dashboardLink = document.getElementById("dashboardLink");
  const logoutLink = document.getElementById("logoutLink");
  const usernameDisplay = document.getElementById("usernameDisplay");

  if (currentUser) {
    loginLink.style.display = "none";
    registerLink.style.display = "none";
    dashboardLink.style.display = "block";
    logoutLink.style.display = "block";
    usernameDisplay.style.display = "inline-block";
    usernameDisplay.textContent = currentUser.username || currentUser.name || "User";
  } else {
    loginLink.style.display = "block";
    registerLink.style.display = "block";
    dashboardLink.style.display = "none";
    logoutLink.style.display = "none";
    usernameDisplay.style.display = "none";
    usernameDisplay.textContent = "";
  }
}

function showPage(pageId) {
  const pageMap = {
    homePage: "/pages/home.html",
    loginPage: "/pages/login.html",
    registerPage: "/pages/register.html",
    profilePage: "/pages/profile.html",
    bookingPage: "/pages/booking.html",
    dashboardPage: "/pages/dashboard.html",
  };

  if (pageMap[pageId]) {
    window.location.href = pageMap[pageId];
  }
}

function showHome() {
  showPage("homePage");
  loadTutors();
}

function showLogin() {
  showPage("loginPage");
}

function showRegister() {
  showPage("registerPage");
}

function showDashboard() {
  if (!currentUser) {
    showMessage("Please login to view your dashboard", "error");
    showLogin();
    return;
  }
  showPage("dashboardPage");
  loadBookings();
}

function showProfile(tutorName) {
  sessionStorage.setItem("currentTutor", tutorName);
  showPage("profilePage");
}

function showBooking(tutorName) {
  if (!currentUser) {
    showMessage("Please login to book a session", "error");
    showLogin();
    return;
  }
  sessionStorage.setItem("bookingTutor", tutorName);
  showPage("bookingPage");
}

async function apiCall(endpoint, options = {}) {
  const token = getAuthToken();
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
}

async function login(email, password) {
  try {
    const data = await apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    setAuthToken(data.token);
    currentUser = data.user;
    updateNavbar();
    showMessage("Login successful!", "success");
    showHome();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

async function register(username, email, password) {
  try {
    const data = await apiCall("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, email, password }),
    });

    setAuthToken(data.token);
    currentUser = data.user;
    updateNavbar();
    showMessage("Registration successful!", "success");
    showHome();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

function logout() {
  removeAuthToken();
  currentUser = null;
  updateNavbar();
  showMessage("Logged out successfully", "info");
  showHome();
}

async function checkAuth() {
  const token = getAuthToken();
  if (!token) return;

  try {
    const data = await apiCall("/auth/me");
    currentUser = data.user;
    updateNavbar();
  } catch (error) {
    removeAuthToken();
    currentUser = null;
    updateNavbar();
  }
}

async function loadTutors() {
  try {
    const tutors = await apiCall("/tutors");
    displayTutors(tutors);
  } catch (error) {
    showMessage("Failed to load tutors", "error");
  }
}

function displayTutors(tutors) {
  const container = document.getElementById("tutorsContainer");
  container.innerHTML = tutors
    .map(
      (tutor) => `
        <div class="tutor-card">
            <img src="${tutor.image}" alt="${tutor.name}" class="tutor-image">
            <h3 class="tutor-name">${tutor.name}</h3>
            <p class="tutor-subject">${tutor.subject}</p>
            <p class="tutor-bio">${tutor.bio}</p>
            <button class="btn btn-primary" onclick="showProfile('${tutor.name}')">View Profile</button>
        </div>
    `
    )
    .join("");
}

async function loadTutorProfile(tutorName) {
  try {
    const tutor = await apiCall(
      `/tutors/${tutorName.toLowerCase().replace(/\s+/g, "-")}`
    );
    displayTutorProfile(tutor);
  } catch (error) {
    showMessage("Failed to load tutor profile", "error");
  }
}

function displayTutorProfile(tutor) {
  const container = document.getElementById("tutorProfile");
  container.innerHTML = `
        <div class="profile-header">
            <img src="${tutor.image}" alt="${tutor.name}" class="profile-image">
            <div class="profile-info">
                <h1>${tutor.name}</h1>
                <p class="profile-subject">${tutor.subject}</p>
                <p><strong>Rating:</strong> ${tutor.rating}/5.0</p>
                <p><strong>Experience:</strong> ${tutor.experience}</p>
            </div>
        </div>
        
        <div class="profile-details">
            <div class="detail-section">
                <h3>About</h3>
                <p>${tutor.bio}</p>
            </div>
            
            <div class="detail-section">
                <h3>Education</h3>
                <p>${tutor.education}</p>
            </div>
            
            <div class="detail-section">
                <h3>Availability</h3>
                <p>${tutor.availability}</p>
            </div>
            
            <div class="detail-section">
                <h3>Specialties</h3>
                <div class="specialties">
                    ${tutor.specialties
                      .map(
                        (specialty) =>
                          `<span class="specialty-tag">${specialty}</span>`
                      )
                      .join("")}
                </div>
            </div>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn btn-primary" onclick="showBooking('${
              tutor.name
            }')">Book Session</button>
        </div>
    `;
}

async function createBooking(
  tutor,
  subject,
  preferredDate,
  preferredTime,
  notes
) {
  try {
    const data = await apiCall("/bookings", {
      method: "POST",
      body: JSON.stringify({
        tutor,
        subject,
        preferredDate,
        preferredTime,
        notes,
      }),
    });

    showMessage("Booking created successfully!", "success");
    showDashboard();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

async function loadBookings() {
  try {
    const bookings = await apiCall("/bookings");
    displayBookings(bookings);
  } catch (error) {
    showMessage("Failed to load bookings", "error");
  }
}

function displayBookings(bookings) {
  const container = document.getElementById("bookingsContainer");

  if (bookings.length === 0) {
    container.innerHTML =
      '<p style="text-align: center; color: #7f8c8d; font-size: 1.2rem;">No bookings found. <a href="#" onclick="showHome()">Browse tutors</a> to book a session.</p>';
    return;
  }

  container.innerHTML = bookings
    .map(
      (booking) => `
        <div class="booking-card">
            <div class="booking-header">
                <h3 class="booking-tutor">${booking.tutor}</h3>
                <span class="booking-status status-${booking.status}">${
        booking.status
      }</span>
            </div>
            
            <div class="booking-details">
                <div class="booking-detail">
                    <strong>Subject:</strong>
                    <span>${booking.subject}</span>
                </div>
                <div class="booking-detail">
                    <strong>Date:</strong>
                    <span>${new Date(
                      booking.preferredDate
                    ).toLocaleDateString()}</span>
                </div>
                <div class="booking-detail">
                    <strong>Time:</strong>
                    <span>${booking.preferredTime}</span>
                </div>
                <div class="booking-detail">
                    <strong>Booked:</strong>
                    <span>${new Date(
                      booking.createdAt
                    ).toLocaleDateString()}</span>
                </div>
            </div>
            
            ${
              booking.notes
                ? `<p><strong>Notes:</strong> ${booking.notes}</p>`
                : ""
            }
            
            <div class="booking-actions">
                <button class="btn btn-small btn-danger" onclick="cancelBooking('${
                  booking._id
                }')">Cancel</button>
            </div>
        </div>
    `
    )
    .join("");
}

async function cancelBooking(bookingId) {
  if (!confirm("Are you sure you want to cancel this booking?")) return;

  try {
    await apiCall(`/bookings/${bookingId}`, {
      method: "PATCH",
      body: JSON.stringify({ status: "cancelled" }),
    });

    showMessage("Booking cancelled", "info");
    loadBookings();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

function initializePage() {
  const currentPage = window.location.pathname.split("/").pop();

  checkAuth();

  switch (currentPage) {
    case "home.html":
      loadTutors();
      break;
    case "profile.html":
      const tutorName = sessionStorage.getItem("currentTutor");
      if (tutorName) {
        loadTutorProfile(tutorName);
      }
      break;
    case "booking.html":
      const bookingTutor = sessionStorage.getItem("bookingTutor");
      if (bookingTutor) {
        document.getElementById("bookingTutor").value = bookingTutor;
      }
      const today = new Date().toISOString().split("T")[0];
      document.getElementById("bookingDate").min = today;
      break;
    case "dashboard.html":
      loadBookings();
      break;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initializePage();

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;
      login(email, password);
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("registerUsername").value;
      const email = document.getElementById("registerEmail").value;
      const password = document.getElementById("registerPassword").value;
      register(username, email, password);
    });
  }

  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const tutor = document.getElementById("bookingTutor").value;
      const subject = document.getElementById("bookingSubject").value;
      const preferredDate = document.getElementById("bookingDate").value;
      const preferredTime = document.getElementById("bookingTime").value;
      const notes = document.getElementById("bookingNotes").value;

      createBooking(tutor, subject, preferredDate, preferredTime, notes);
    });
  }
});
