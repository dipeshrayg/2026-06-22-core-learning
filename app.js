// Application Logic for Core Learning LMS

// State
const state = {
    userProfileDropdownVisible: false,
    enrolledCourses: [],
    progressData: {},
    courses: {
        1: { name: "Advanced JavaScript", progress: [0, 0, 0, 0] },
        2: { name: "Web Accessibility", progress: [0, 0, 0, 0] },
        3: { name: "Data Visualization", progress: [0, 0, 0, 0] },
    }
};

// DOM Elements
const userProfileBtn = document.getElementById('user-profile-btn');
const userProfileDropdown = document.getElementById('user-profile-dropdown');
const enrollButtons = document.querySelectorAll('.enroll-btn');
const enrolledCoursesSection = document.getElementById('enrolled-courses');
const enrolledCoursesList = document.getElementById('enrolled-courses-list');
const progressGraphCanvas = document.getElementById('progress-graph');
const logoutBtn = document.getElementById('logout-btn');

// Initialize Canvas Context
const ctx = progressGraphCanvas.getContext('2d');

// Set canvas dimensions explicitly
progressGraphCanvas.width = 800;
progressGraphCanvas.height = 400;

// Toggle User Profile Dropdown
function toggleUserProfile() {
    state.userProfileDropdownVisible = !state.userProfileDropdownVisible;
    userProfileDropdown.classList.toggle('hidden', !state.userProfileDropdownVisible);
    userProfileDropdown.setAttribute('aria-hidden', !state.userProfileDropdownVisible);
    userProfileBtn.setAttribute('aria-expanded', state.userProfileDropdownVisible);
}

// Enroll in a Course
function enrollInCourse(courseId) {
    if (!state.enrolledCourses.includes(courseId)) {
        state.enrolledCourses.push(courseId);
        updateProgressData(courseId);
        renderEnrolledCourses();
        renderProgressGraph();
        displayFeedback(`Successfully enrolled in ${state.courses[courseId].name}!`, 'success');
    } else {
        displayFeedback('You are already enrolled in this course.', 'warning');
    }
}

// Render Enrolled Courses
function renderEnrolledCourses() {
    enrolledCoursesList.innerHTML = '';
    state.enrolledCourses.forEach(courseId => {
        const courseElem = document.createElement('div');
        courseElem.classList.add('enrolled-course');
        courseElem.textContent = state.courses[courseId].name;
        enrolledCoursesList.appendChild(courseElem);
    });

    enrolledCoursesSection.classList.remove('hidden');
}

// Logout User
function logoutUser() {
    state.userProfileDropdownVisible = false;
    userProfileDropdown.classList.add('hidden');
    userProfileDropdown.setAttribute('aria-hidden', 'true');
    userProfileBtn.setAttribute('aria-expanded', 'false');

    state.enrolledCourses = [];
    for (let courseId in state.courses) {
        state.courses[courseId].progress.fill(0);
    }

    renderEnrolledCourses();
    renderProgressGraph();

    // Redirect to login page
    window.location.href = 'login.html';

    displayFeedback('You have been logged out.', 'info');
}

// Display Feedback
function displayFeedback(message, type) {
    const feedback = document.createElement('div');
    feedback.className = `feedback feedback-${type}`;
    feedback.textContent = message;
    document.body.appendChild(feedback);

    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// Update Progress Data
function updateProgressData(courseId) {
    const progressIncrement = Math.floor(Math.random() * 20) + 10;
    for (let i = 0; i < state.courses[courseId].progress.length; i++) {
        state.courses[courseId].progress[i] = Math.min(state.courses[courseId].progress[i] + progressIncrement, 100);
    }
}

// Aggregate Progress Data
function aggregateProgressData() {
    const totalWeeks = state.courses[1].progress.length;
    const aggregatedProgress = Array(totalWeeks).fill(0);
    const enrolledCoursesCount = state.enrolledCourses.length;

    if (enrolledCoursesCount === 0) {
        return Array(totalWeeks).fill(0);
    }

    state.enrolledCourses.forEach(courseId => {
        state.courses[courseId].progress.forEach((value, index) => {
            aggregatedProgress[index] += value;
        });
    });

    return aggregatedProgress.map(value => Math.round(value / enrolledCoursesCount));
}

// Render Progress Graph
function renderProgressGraph() {
    ctx.clearRect(0, 0, progressGraphCanvas.width, progressGraphCanvas.height);

    const progressData = aggregateProgressData();
    const labels = ["Week 1", "Week 2", "Week 3", "Week 4"];

    ctx.fillStyle = '#007bff';
    const barWidth = 100;
    const gap = 50;
    const maxBarHeight = 300;

    progressData.forEach((value, index) => {
        const barHeight = (value / 100) * maxBarHeight;
        const x = gap + index * (barWidth + gap);
        const y = progressGraphCanvas.height - barHeight;

        ctx.fillRect(x, y, barWidth, barHeight);

        ctx.fillStyle = '#000';
        ctx.fillText(`${value}%`, x + barWidth / 4, y - 10);
        ctx.fillStyle = '#007bff';
    });

    // Add labels
    ctx.fillStyle = '#000';
    labels.forEach((label, index) => {
        const x = gap + index * (barWidth + gap);
        ctx.fillText(label, x + barWidth / 4, progressGraphCanvas.height - 10);
    });
}

// Event Listeners
userProfileBtn.addEventListener('click', toggleUserProfile);
logoutBtn.addEventListener('click', logoutUser);

enrollButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const courseId = parseInt(e.target.getAttribute('data-course-id'), 10);
        enrollInCourse(courseId);
    });
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderProgressGraph();
});