/* ===== Course Data ===== */
const courseNames = [
  "HTML & CSS Basics",
  "Responsive Web Design",
  "JavaScript Essentials",
  "UI/UX Design",
];

const courseStatuses = [
  "Open Now",
  "Open Now",
  "Coming Soon",
  "Coming Soon",
];

const courseLaunchDates = [
  "2026-07-20",
  "2026-07-25",
  "2026-08-01",
  "2026-06-01",
];

/* ===== Date Constants ===== */
const today = new Date();
today.setHours(0, 0, 0, 0);
const MS_PER_DAY = 1000 * 60 * 60 * 24;

/* ===== Task 4: daysLeft() ===== */
function daysLeft(launchDate) {
  const launch = new Date(launchDate);
  launch.setHours(0, 0, 0, 0);

  const diffMs = launch - today;
  return Math.round(diffMs / MS_PER_DAY);
}

/* ===== Task 4: getDaysLabel() ===== */
function getDaysLabel(days) {
  if (days > 0) {
    return `${days} Days Left`;
  }

  if (days === 0) {
    return "Launching Today";
  }

  return "Already Launched";
}

/* ===== Task 4: filterByStatus() ===== */
function filterByStatus(status) {
  const matchingCourses = [];

  for (let i = 0; i < courseNames.length; i++) {
    if (courseStatuses[i] === status) {
      matchingCourses.push({
        name: courseNames[i],
        status: courseStatuses[i],
        launchDate: courseLaunchDates[i],
      });
    }
  }

  return matchingCourses;
}

/* ===== Task 4: Loop all courses — console output ===== */
function logAllCourses() {
  console.log("===== ALL COURSES =====");

  for (let i = 0; i < courseNames.length; i++) {
    const days = daysLeft(courseLaunchDates[i]);
    const label = getDaysLabel(days);

    console.log(`Name: ${courseNames[i]}`);
    console.log(`Status: ${courseStatuses[i]}`);
    console.log(`Launch Date: ${courseLaunchDates[i]}`);
    console.log(`Days Label: ${label}`);
  }
}

function logOpenNowCourses() {
  console.log("===== OPEN NOW COURSES =====");

  const openNowCourses = filterByStatus("Open Now");

  for (let i = 0; i < openNowCourses.length; i++) {
    const course = openNowCourses[i];
    const days = daysLeft(course.launchDate);
    const label = getDaysLabel(days);

    console.log(`Name: ${course.name}`);
    console.log(`Status: ${course.status}`);
    console.log(`Launch Date: ${course.launchDate}`);
    console.log(`Days Label: ${label}`);
  }
}

function logUpcomingCourses() {
  console.log("===== UPCOMING COURSES =====");

  for (let i = 0; i < courseNames.length; i++) {
    const days = daysLeft(courseLaunchDates[i]);

    if (days > 0) {
      console.log(courseNames[i]);
      console.log(`Days Remaining: ${days}`);
    }
  }
}

/* ===== Page Interactions ===== */
document.addEventListener("DOMContentLoaded", () => {
  logAllCourses();
  logOpenNowCourses();
  logUpcomingCourses();

  const signupForm = document.querySelector(".signup-form");

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Welcome to EduNova! Your account has been created.");
      signupForm.reset();
    });
  }

  const mobileLinks = document.querySelectorAll(".mobile-nav .nav-link");
  const navToggle = document.getElementById("nav-toggle");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) {
        navToggle.checked = false;
      }
    });
  });
});
