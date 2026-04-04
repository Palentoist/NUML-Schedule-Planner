// Timetable data from BSCS Spring 2026
const timetableData = {
    1: { 
        "CSIT-107-T": [
            { day: 1, time: "08:00", room: "Room # 06 - Ghazali", teacher: "Ms. Rabia Yousaf" },
            { day: 1, time: "08:55", room: "Room # 06 - Ghazali", teacher: "Ms. Rabia Yousaf" },
            { day: 2, time: "10:45", room: "Room # 06 - Ghazali", teacher: "Ms. Rabia Yousaf" }
        ],
        "CSIT-107-L": [
            { day: 3, time: "10:45", room: "Computational Intelligence Lab Ghazali", teacher: "Ms. Rabia Yousaf" },
            { day: 3, time: "11:40", room: "Computational Intelligence Lab Ghazali", teacher: "Ms. Rabia Yousaf" }
        ],
        "ESFE-108": [
            { day: 1, time: "09:50", room: "Room # F16 - Ibn e Rushd", teacher: "Ms.Sadia Hoori" },
            { day: 3, time: "08:00", room: "Room # F16 - Ibn e Rushd", teacher: "Ms.Sadia Hoori" }
        ],
        "SSIS-109": [
            { day: 3, time: "10:45", room: "Room # F16 - Ibn e Rushd", teacher: "Dr Abdul Qayum" },
            { day: 3, time: "11:40", room: "Room # F16 - Ibn e Rushd", teacher: "Dr Abdul Qayum" }
        ],
        "EEAP-110-T": [
            { day: 2, time: "08:00", room: "Room # 31 - Ghazali", teacher: "Mr. Muneeb Abbasi" },
            { day: 2, time: "08:55", room: "Room # 31 - Ghazali", teacher: "Mr. Muneeb Abbasi" }
        ],
        "EEAP-110-L": [
            { day: 3, time: "10:45", room: "Physics Lab II - Ghazali", teacher: "Mr. Muneeb Abbasi" },
            { day: 3, time: "11:40", room: "Physics Lab II - Ghazali", teacher: "Mr. Muneeb Abbasi" }
        ],
        "SSPS-111": [
            { day: 4, time: "08:00", room: "Room # 63 - Ghazali", teacher: "Ms.Maria Younas" },
            { day: 4, time: "08:55", room: "Room # 63 - Ghazali", teacher: "Ms.Maria" }
        ],
        "CSPF-112-T": [
            { day: 3, time: "08:00", room: "Room # 41 - Ghazali", teacher: "Mr. Salman Ahmed" },
            { day: 3, time: "08:55", room: "Room # 41 - Ghazali", teacher: "Mr. Salman Ahmed" },
            { day: 3, time: "11:40", room: "Room # 63 - Ghazali", teacher: "Mr. Salman Ahmed" }
        ],
        "CSPF-112-L": [
            { day: 4, time: "08:00", room: "AI Lab I - Ibne Rushd Block", teacher: "Mr. Salman Ahmed" },
            { day: 4, time: "08:55", room: "AI Lab I - Ibne Rushd Block", teacher: "Mr. Salman Ahmed" },
            { day: 1, time: "09:50", room: "AI Lab I - Ibne Rushd Block", teacher: "Mr. Salman Ahmed" }
        ],
        "MTPM-161": [
            { day: 3, time: "12:35", room: "Room # 06 - Ghazali", teacher: "Mr.Hazber Samson" }
        ]
    },
    2: { // Semester II
        "MTCA-113": [
            { day: 1, time: "08:00", room: "Room # S18- 2nd Floor Ibn e Rushd Block", teacher: "Dr. Arjumand" },
            { day: 1, time: "08:55", room: "Room # S18- 2nd Floor Ibn e Rushd Block", teacher: "Dr. Arjumand" },
            { day: 1, time: "09:50", room: "Room # S18- 2nd Floor Ibn e Rushd Block", teacher: "Dr. Arjumand" }
        ],
        "ESEW-114": [
            { day: 1, time: "10:45", room: "Room # 6 - Ghazali", teacher: "Ms.Ada Nabi" },
            { day: 2, time: "11:40", room: "Room # F16 - Ibn e Rushd", teacher: "Ms.Ada Nabi" },
            { day: 2, time: "12:35", room: "Room # F16 - Ibn e Rushd", teacher: "Ms.Ada Nabi" }
        ],
        "SSCE-115": [
            { day: 1, time: "08:00", room: "Room # S18- 2nd Floor Ibn e Rushd Block", teacher: "Ms.Bisma Riaz" },
            { day: 2, time: "08:00", room: "Room # S18- 2nd Floor Ibn e Rushd Block", teacher: "Ms.Bisma Riaz" }
        ],
        "CSDT-116": [
            { day: 1, time: "08:00", room: "Room # 63 - Ghazali", teacher: "Ms.Bisma Riaz" },
            { day: 2, time: "11:40", room: "Room # 66 - Ghazali", teacher: "Ms.Bisma Riaz" },
            { day: 2, time: "12:35", room: "Room # 66 - Ghazali", teacher: "Ms.Bisma Riaz" }
        ],
        "CSOO-117-T": [
            { day: 1, time: "08:55", room: "Room # 63 - Ghazali", teacher: "Ms.Ayesha Safdar" },
            { day: 1, time: "09:50", room: "Room # 63 - Ghazali", teacher: "Ms.Ayesha Safdar" },
            { day: 3, time: "11:40", room: "Room # 29 - Ghazali", teacher: "Ms.Ayesha Safdar" }
        ],
        "CSOO-117-L": [
            { day: 1, time: "08:00", room: "Computational Intelligence Lab Ghazali", teacher: "Ms.Sana Iftikhar" },
            { day: 1, time: "08:55", room: "Computational Intelligence Lab Ghazali", teacher: "Ms.Sana Iftikhar" },
            { day: 1, time: "09:50", room: "Computational Intelligence Lab Ghazali", teacher: "Ms.Sana Iftikhar" }
        ],
        "SSIP-118": [
            { day: 2, time: "11:40", room: "Room # F16 - Ibn e Rushd", teacher: "" },
            { day: 2, time: "12:35", room: "Room # F16 - Ibn e Rushd", teacher: "" }
        ],
        "MTPM-162": [
            { day: 2, time: "12:35", room: "Room # 31 - Ghazali", teacher: "Mr.Hazber Samson" }
        ]
    },
    5: { // Semester V
        "CSCA-340-T": [
            { day: 4, time: "11:40", room: "Room # 7 - Ghazali", teacher: "Ms. Mehwish Zeb Abbasi" },
            { day: 4, time: "12:35", room: "Room # G4 - Ground Floor Ibn E Rushd Block", teacher: "Ms.Asma Zain" }
        ],
        "CSCA-340-L": [
            { day: 1, time: "08:00", room: "CS Lab IV - Ibne Rushd Block", teacher: "Ms. Mehwish Zeb Abbasi" },
            { day: 1, time: "08:55", room: "CS Lab IV - Ibne Rushd Block", teacher: "Ms. Mehwish Zeb Abbasi" },
            { day: 1, time: "09:50", room: "CS Lab IV - Ibne Rushd Block", teacher: "Ms. Mehwish Zeb Abbasi" }
        ],
        "CSAA-341": [
            // Add times based on timetable
        ],
        "MTMV-342": [
            { day: 1, time: "08:00", room: "Room # 7 - Ghazali", teacher: "Dr Irfan Rashid" },
            { day: 2, time: "08:55", room: "Room # 34 - Ghazali", teacher: "Dr Irfan Rashid" },
            { day: 2, time: "09:50", room: "Room # 34 - Ghazali", teacher: "Dr Irfan Rashid" }
        ],
        "MTSP-343": [
            { day: 1, time: "08:00", room: "Room # 4 - Ghazali", teacher: "Dr. Irsa Sajjad" },
            { day: 1, time: "08:55", room: "Room # 4 - Ghazali", teacher: "Dr. Irsa Sajjad" },
            { day: 1, time: "09:50", room: "Room # 4 - Ghazali", teacher: "Dr. Irsa Sajjad" }
        ],
        "CSOS-344-T": [
            { day: 1, time: "10:45", room: "Room # 4 - Ghazali", teacher: "Ms. Rabbia Basharat" },
            { day: 1, time: "11:40", room: "Room # 4 - Ghazali", teacher: "Ms. Rabbia Basharat" },
            { day: 2, time: "09:50", room: "Room # 34 - Ghazali", teacher: "Ms. Rabbia Basharat" }
        ],
        "CSOS-344-L": [
            { day: 1, time: "08:00", room: "CS Lab IV - Ibne Rushd Block", teacher: "Mr. Meesum Raza" },
            { day: 1, time: "08:55", room: "CS Lab IV - Ibne Rushd Block", teacher: "Mr. Meesum Raza" },
            { day: 1, time: "09:50", room: "CS Lab IV - Ibne Rushd Block", teacher: "Mr. Meesum Raza" }
        ],
        "CSWE-345-T": [
            { day: 1, time: "10:45", room: "CS Lab IV - Ibne Rushd Block", teacher: "Ms. Farnaz Akbar" },
            { day: 1, time: "11:40", room: "Room # 35 - Ghazali", teacher: "Ms. Farnaz Akbar" },
            { day: 1, time: "12:35", room: "CS Lab IV - Ibne Rushd Block", teacher: "Ms. Farnaz Akbar" }
        ],
        "CSWE-345-L": [
            { day: 2, time: "08:00", room: "Applied Programming Lab Ghazali", teacher: "Mr. Suleman" },
            { day: 2, time: "08:55", room: "Applied Programming Lab Ghazali", teacher: "Mr. Suleman" },
            { day: 3, time: "08:00", room: "Applied Programming Lab Ghazali", teacher: "Mr. Suleman" }
        ]
    }
    // Add more semesters as needed
};

const semesterCourses = {
    1: [
        { code: "CSIT-107-T", name: "Application of Info. & Comm. Tech.-T", theory: 2, lab: 0, total: 2 },
        { code: "CSIT-107-L", name: "Application of Info. & Comm. Tech.-L", theory: 0, lab: 1, total: 1 },
        { code: "ESFE-108", name: "Functional English", theory: 3, lab: 0, total: 3 },
        { code: "SSIS-109", name: "Islamic Studies", theory: 2, lab: 0, total: 2 },
        { code: "EEAP-110-T", name: "Applied Physics-T", theory: 2, lab: 0, total: 2 },
        { code: "EEAP-110-L", name: "Applied Physics-L", theory: 0, lab: 1, total: 1 },
        { code: "SSPS-111", name: "Pakistan Studies", theory: 2, lab: 0, total: 2 },
        { code: "CSPF-112-T", name: "Programming Fundamentals-T", theory: 3, lab: 0, total: 3 },
        { code: "CSPF-112-L", name: "Programming Fundamentals-L", theory: 0, lab: 1, total: 1 },
        { code: "MTPM-161", name: "Math-I", theory: 3, lab: 0, total: 3 }
    ],
    2: [
        { code: "MTCA-113", name: "Calculus and Analytical Geometry", theory: 3, lab: 0, total: 3 },
        { code: "ESEW-114", name: "Expository Writing", theory: 3, lab: 0, total: 3 },
        { code: "SSCE-115", name: "Civics and Community Engagement", theory: 2, lab: 0, total: 2 },
        { code: "CSDT-116", name: "Discrete Structures", theory: 3, lab: 0, total: 3 },
        { code: "CSOO-117-T", name: "Object Oriented Programming-T", theory: 3, lab: 0, total: 3 },
        { code: "CSOO-117-L", name: "Object Oriented Programming-L", theory: 0, lab: 1, total: 1 },
        { code: "SSIP-118", name: "Ideology and Constitution of Pakistan", theory: 2, lab: 0, total: 2 },
        { code: "MTPM-162", name: "Math-II", theory: 3, lab: 0, total: 3 }
    ],
    3: [
        { code: "CSDM-205", name: "Digital Marketing", theory: 2, lab: 0, total: 2 },
        { code: "SSFQ-206", name: "Fehm-e-Quran-I", theory: 1, lab: 0, total: 1 },
        { code: "CSDL-207-T", name: "Digital Logic Design-T", theory: 2, lab: 0, total: 2 },
        { code: "CSDL-207-L", name: "Digital Logic Design-L", theory: 0, lab: 1, total: 1 },
        { code: "CSDS-208-T", name: "Data Structures-T", theory: 3, lab: 0, total: 3 },
        { code: "CSDS-208-L", name: "Data Structures-L", theory: 0, lab: 1, total: 1 },
        { code: "CSDB-210-T", name: "Database System-T", theory: 3, lab: 0, total: 3 },
        { code: "CSDB-210-L", name: "Database System-L", theory: 0, lab: 1, total: 1 },
        { code: "MTLA-211", name: "Linear Algebra", theory: 3, lab: 0, total: 3 }
    ],
    4: [
        { code: "CSPP-212", name: "Professional Practices", theory: 2, lab: 0, total: 2 },
        { code: "CSAI-213-T", name: "Artificial Intelligence-T", theory: 2, lab: 0, total: 2 },
        { code: "CSAI-213-L", name: "Artificial Intelligence-L", theory: 0, lab: 1, total: 1 },
        { code: "CSSE-214", name: "Software Engineering", theory: 3, lab: 0, total: 3 },
        { code: "CSCO-215-T", name: "Comp. Org. & Assembly Language-T", theory: 2, lab: 0, total: 2 },
        { code: "CSCO-215-L", name: "Comp. Org. & Assembly Language-L", theory: 0, lab: 1, total: 1 },
        { code: "CSWT-216-T", name: "Web-Technology-T", theory: 2, lab: 0, total: 2 },
        { code: "CSWT-216-L", name: "Web-Technology-L", theory: 0, lab: 1, total: 1 },
        { code: "MSTE-214", name: "Technology Enterpreneurship", theory: 2, lab: 0, total: 2 },
        { code: "SSFQ-241", name: "Fehm-e-Quran-II", theory: 1, lab: 0, total: 1 }
    ],
    5: [
        { code: "CSCA-340-T", name: "Computer Architecture-T", theory: 2, lab: 0, total: 2 },
        { code: "CSCA-340-L", name: "Computer Architecture-L", theory: 0, lab: 1, total: 1 },
        { code: "CSAA-341", name: "Analysis of Algorithms", theory: 3, lab: 0, total: 3 },
        { code: "MTMV-342", name: "Multi Variable Calculus", theory: 3, lab: 0, total: 3 },
        { code: "MTSP-343", name: "Statistics & Probability", theory: 3, lab: 0, total: 3 },
        { code: "CSOS-344-T", name: "Operating System-T", theory: 2, lab: 0, total: 2 },
        { code: "CSOS-344-L", name: "Operating System-L", theory: 0, lab: 1, total: 1 },
        { code: "CSWE-345-T", name: "Web Engineering-T", theory: 2, lab: 0, total: 2 },
        { code: "CSWE-345-L", name: "Web Engineering-L", theory: 0, lab: 1, total: 1 }
    ],
    6: [
        { code: "CSTA-347", name: "Theory of Automata", theory: 3, lab: 0, total: 3 },
        { code: "CSCN-348-T", name: "Computer Networks-T", theory: 2, lab: 0, total: 2 },
        { code: "CSCN-348-L", name: "Computer Networks-L", theory: 0, lab: 1, total: 1 },
        { code: "CSNA-349-T", name: "Numerical Analysis-T", theory: 2, lab: 0, total: 2 },
        { code: "CSNA-349-L", name: "Numerical Analysis-L", theory: 0, lab: 1, total: 1 },
        { code: "CSAP-350-T", name: "Advanced Programming (VP)-T", theory: 2, lab: 0, total: 2 },
        { code: "CSAP-350-L", name: "Advanced Programming (VP)-L", theory: 0, lab: 1, total: 1 },
        { code: "CSAD-351-T", name: "Adv. Database Management System-T", theory: 2, lab: 0, total: 2 },
        { code: "CSAD-351-L", name: "Adv. Database Management System-L", theory: 0, lab: 1, total: 1 },
        { code: "ESTW-352", name: "Technical & Business Writing", theory: 3, lab: 0, total: 3 }
    ],
    7: [
        { code: "CSCG-420-T", name: "HCI & Computer Graphics-T", theory: 2, lab: 0, total: 2 },
        { code: "CSCG-420-L", name: "HCI & Computer Graphics-L", theory: 0, lab: 1, total: 1 },
        { code: "CSCC-421-T", name: "Compiler Construction-T", theory: 2, lab: 0, total: 2 },
        { code: "CSCC-421-L", name: "Compiler Construction-L", theory: 0, lab: 1, total: 1 },
        { code: "CSDC-422-T", name: "Parallel & Distributed Computing-T", theory: 2, lab: 0, total: 2 },
        { code: "CSDC-422-L", name: "Parallel & Distributed Computing-L", theory: 0, lab: 1, total: 1 },
        { code: "SEST-423-T", name: "Software Testing & Quality Assurance-T", theory: 2, lab: 0, total: 2 },
        { code: "SEST-423-L", name: "Software Testing & Quality Assurance-L", theory: 0, lab: 1, total: 1 },
        { code: "CSFP-420", name: "Final Year Project – I", theory: 0, lab: 3, total: 3 },
        { code: "CSMA-424-T", name: "Mobile Application Development-T", theory: 2, lab: 0, total: 2 },
        { code: "CSMA-424-L", name: "Mobile Application Development-L", theory: 0, lab: 1, total: 1 }
    ],
    8: [
        { code: "FLxx-426", name: "Foreign Language (Chinese / Japanese / French / Arabic / German)", theory: 3, lab: 0, total: 3 },
        { code: "CSCD-427-T", name: "Cloud Computing-T", theory: 2, lab: 0, total: 2 },
        { code: "CSCD-427-L", name: "Cloud Computing-L", theory: 0, lab: 1, total: 1 },
        { code: "CSIS-428-T", name: "Information Security-T", theory: 2, lab: 0, total: 2 },
        { code: "CSIS-428-L", name: "Information Security-L", theory: 0, lab: 1, total: 1 },
        { code: "CSFP-421", name: "Final Year Project – II", theory: 0, lab: 3, total: 3 },
        { code: "MSFM-425", name: "Financial Management", theory: 3, lab: 0, total: 3 }
    ]
};

let courses = [];
let currentUser = null;

// Check authentication
function checkAuth() {
    const userStr = localStorage.getItem('numlCurrentUser');
    if (!userStr) {
        window.location.href = 'Login&Signup.html';
        return false;
    }
    currentUser = JSON.parse(userStr);

    // Display user greeting
    const greeting = document.getElementById('userGreeting');
    if (greeting) 
    {
        const hour = new Date().getHours();
        let greetingText = 'Good morning';
        if (hour >= 12 && hour < 17) greetingText = 'Good afternoon';
        else if (hour >= 17) greetingText = 'Good evening';
        greeting.textContent = `${greetingText}, ${currentUser.name}!`;
    }
    return true;
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('numlCurrentUser');
        window.location.href = 'Login&Signup.html';
    }
}

// Get storage key for current user
function getStorageKey() {
    return `numlBscsAttendance_${currentUser.email}`;
}

// Load courses from localStorage
function loadCourses() {
    if (!currentUser) return;
    const stored = localStorage.getItem(getStorageKey());
    if (stored) {
        courses = JSON.parse(stored);
        renderCourses();
        updateSummary();
    }
}

// Save courses to localStorage
function saveCourses() {
    if (!currentUser) return;
    localStorage.setItem(getStorageKey(), JSON.stringify(courses));
}

// Calculate total slots based on credit hours
function calculateTotalSlots(credits) {
    return credits * 16;
}

// Semester selector
document.getElementById('semester').addEventListener('change', function () {
    const semester = this.value;
    const courseSelect = document.getElementById('courseSelect');

    if (semester) {
        courseSelect.disabled = false;
        courseSelect.innerHTML = '<option value="">Select a course</option>';

        semesterCourses[semester].forEach((course, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${course.code} - ${course.name} (${course.total} CH)`;
            courseSelect.appendChild(option);
        });
    } else {
        courseSelect.disabled = true;
        courseSelect.innerHTML = '<option value="">Select a semester first</option>';
    }
});

// Add course form
document.getElementById('courseForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const semester = document.getElementById('semester').value;
    const courseIndex = document.getElementById('courseSelect').value;
    const courseData = semesterCourses[semester][courseIndex];
    const totalSlots = calculateTotalSlots(courseData.total);

    // Check if course already exists
    const exists = courses.some(c => c.code === courseData.code);
    if (exists) {
        alert('This course has already been added!');
        return;
    }

    const course = {
        id: Date.now(),
        semester: semester,
        code: courseData.code,
        name: courseData.name,
        credits: courseData.total,
        totalSlots: totalSlots,
        attendedSlots: 0,
        skippedSlots: 0
    };

    courses.push(course);
    saveCourses();
    renderCourses();
    updateSummary();

    // Reset form
    this.reset();
    document.getElementById('courseSelect').disabled = true;
    document.getElementById('courseSelect').innerHTML = '<option value="">Select a semester first</option>';
});

// Attend class
function attendClass(id) {
    const course = courses.find(c => c.id === id);
    if (course && course.attendedSlots + course.skippedSlots < course.totalSlots) {
        course.attendedSlots++;
        saveCourses();
        renderCourses();
        updateSummary();
        animateCourse(id);
    }
}

// Skip class
function skipClass(id) {
    const course = courses.find(c => c.id === id);
    if (course && course.attendedSlots + course.skippedSlots < course.totalSlots) {
        course.skippedSlots++;
        saveCourses();
        renderCourses();
        updateSummary();
        animateCourse(id);
    }
}

// Undo last action
function undoLast(id) {
    const course = courses.find(c => c.id === id);
    if (course) {
        if (course.skippedSlots > 0) {
            course.skippedSlots--;
        } else if (course.attendedSlots > 0) {
            course.attendedSlots--;
        }
        saveCourses();
        renderCourses();
        updateSummary();
        animateCourse(id);
    }
}

// Animate course update
function animateCourse(id) {
    const courseElement = document.querySelector(`[data-course-id="${id}"]`);
    if (courseElement) {
        courseElement.classList.add('pulse');
        setTimeout(() => {
            courseElement.classList.remove('pulse');
        }, 300);
    }
}

// Render courses
function renderCourses() {
    const coursesList = document.getElementById('coursesList');

    if (courses.length === 0) {
        coursesList.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">📖</div>
                        <div class="empty-text">No courses added yet. Start by adding your first course!</div>
                    </div>
                `;
        return;
    }

    coursesList.innerHTML = courses.map(course => {
        const totalRecorded = course.attendedSlots + course.skippedSlots;
        const remaining = course.totalSlots - totalRecorded;
        const attendance = totalRecorded > 0 ? (course.attendedSlots / totalRecorded) * 100 : 0;
        const status = attendance >= 75 ? 'safe' : attendance >= 65 ? 'warning' : 'danger';
        const statusText = attendance >= 75 ? '✓ Safe' : attendance >= 65 ? '⚠ Warning' : '✗ At Risk';
        const color = attendance >= 75 ? '#2d7a4f' : attendance >= 65 ? '#d97706' : '#dc2626';

        // Calculate remaining slots to reach 75%
        const minRequired = Math.ceil(course.totalSlots * 0.75);
        const needToAttend = Math.max(0, minRequired - course.attendedSlots);
        const canStillSkip = Math.max(0, course.totalSlots - minRequired - course.skippedSlots);

        // Calculate progress for tracker
        const trackerProgress = totalRecorded > 0 ? (course.attendedSlots / minRequired) * 100 : 0;
        const trackerColor = attendance >= 75 ? '#2d7a4f' : attendance >= 65 ? '#d97706' : '#dc2626';

        return `
                    <div class="course-item" data-course-id="${course.id}">
                        <div class="course-header-row">
                            <div class="course-info">
                                <div class="course-name">${course.name}</div>
                                <div class="course-code">${course.code} • Semester ${course.semester}</div>
                                <span class="course-credits">${course.credits} Credit Hours</span>
                            </div>
                        </div>
                        
                        <div class="attendance-controls">
                            <div class="control-btn skip" onclick="skipClass(${course.id})" title="Skip Class">
                                −
                            </div>
                            <div class="attendance-display">
                                <div class="attendance-count">Classes Recorded</div>
                                <div class="attendance-number">${totalRecorded} / ${course.totalSlots}</div>
                            </div>
                            <div class="control-btn" onclick="attendClass(${course.id})" title="Attend Class">
                                +
                            </div>
                        </div>
                        
                        ${totalRecorded > 0 ? `
                            <div class="attendance-bar">
                                <div class="attendance-fill" style="width: ${attendance}%; background: ${color};"></div>
                            </div>
                            
                            <div class="attendance-percentage" style="color: ${color};">
                                ${attendance.toFixed(1)}%
                            </div>
                            
                            <div style="text-align: center; margin-bottom: 15px;">
                                <span class="attendance-status status-${status}">${statusText}</span>
                            </div>
                            
                            <div class="slots-tracker">
                                <div class="tracker-header">
                                    <span class="tracker-title">${attendance >= 75 ? 'Slots You Can Skip' : 'Slots Needed for 75%'}</span>
                                    <span class="tracker-value" style="color: ${trackerColor};">
                                        ${attendance >= 75 ? canStillSkip : needToAttend}
                                    </span>
                                </div>
                                <div class="slots-bar-container">
                                    <div class="slots-bar-fill" style="width: ${Math.min(trackerProgress, 100)}%; background: ${trackerColor};">
                                        ${attendance >= 75 ? '✓' : Math.floor(trackerProgress) + '%'}
                                    </div>
                                    <div class="slots-bar-threshold"></div>
                                </div>
                                <div class="tracker-info" style="color: ${trackerColor};">
                                    ${attendance >= 75
                    ? `Safe! You can skip ${canStillSkip} more class${canStillSkip !== 1 ? 'es' : ''} and stay ≥75%`
                    : `Attend ${needToAttend} more class${needToAttend !== 1 ? 'es' : ''} to reach 75% attendance`
                }
                                </div>
                            </div>
                            
                            <div class="stats-grid">
                                <div class="stat-box">
                                    <div class="stat-label">Attended</div>
                                    <div class="stat-value" style="color: #2d7a4f;">${course.attendedSlots}</div>
                                </div>
                                <div class="stat-box">
                                    <div class="stat-label">Skipped</div>
                                    <div class="stat-value" style="color: #dc2626;">${course.skippedSlots}</div>
                                </div>
                                <div class="stat-box">
                                    <div class="stat-label">Remaining</div>
                                    <div class="stat-value">${remaining}</div>
                                </div>
                            </div>
                        ` : `
                            <div style="text-align: center; padding: 20px; color: var(--text-secondary);">
                                <p>Use +/− buttons to track your attendance</p>
                            </div>
                        `}
                        
                        <div class="delete-btn-wrapper">
                            ${totalRecorded > 0 ? `
                                <button class="btn btn-secondary btn-small" onclick="undoLast(${course.id})" style="margin-right: 8px;">
                                    ↶ Undo Last
                                </button>
                            ` : ''}
                            <button class="btn btn-danger btn-small" onclick="deleteCourse(${course.id})">
                                🗑️ Delete Course
                            </button>
                        </div>
                    </div>
                `;
    }).join('');
}

// Update summary
function updateSummary() {
    const totalCourses = courses.length;

    const coursesWithData = courses.filter(c => (c.attendedSlots + c.skippedSlots) > 0);
    const avgAttendance = coursesWithData.length > 0
        ? coursesWithData.reduce((sum, course) => {
            const total = course.attendedSlots + course.skippedSlots;
            return sum + (course.attendedSlots / total) * 100;
        }, 0) / coursesWithData.length
        : 0;

    const safeCourses = coursesWithData.filter(course => {
        const total = course.attendedSlots + course.skippedSlots;
        return (course.attendedSlots / total) * 100 >= 75;
    }).length;

    const riskyCourses = coursesWithData.filter(course => {
        const total = course.attendedSlots + course.skippedSlots;
        return (course.attendedSlots / total) * 100 < 75;
    }).length;

    document.getElementById('totalCourses').textContent = totalCourses;
    document.getElementById('avgAttendance').textContent = avgAttendance.toFixed(1) + '%';
    document.getElementById('safeCourses').textContent = safeCourses;
    document.getElementById('riskyCourses').textContent = riskyCourses;
}

// Delete course
function deleteCourse(id) {
    if (confirm('Are you sure you want to delete this course? All attendance data will be lost.')) {
        courses = courses.filter(c => c.id !== id);
        saveCourses();
        renderCourses();
        updateSummary();
    }
}

// Initialize
if (checkAuth()) {
    loadCourses();
    requestNotificationPermission();
    startClassNotifications();
}

// Notification system
let notificationInterval = null;
let notifiedClasses = new Set();

function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showToast('✅ Notifications enabled! You\'ll be notified 10 minutes before each class.');
            }
        });
    }
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
                color: white;
                padding: 16px 24px;
                border-radius: 12px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                max-width: 350px;
                font-weight: 500;
            `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

function getPakistanTime() {
    // Get current time in Pakistan timezone (PKT = UTC+5)
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const pakistanTime = new Date(utc + (3600000 * 5));
    return pakistanTime;
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}

function getDayOfWeek(date) {
    return date.getDay(); // 0 = Sunday, 1 = Monday, etc.
}

function parseClassTime(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes; // Convert to minutes since midnight
}

function getUpcomingClasses() {
    const pakistanTime = getPakistanTime();
    const currentDay = getDayOfWeek(pakistanTime);
    const currentMinutes = pakistanTime.getHours() * 60 + pakistanTime.getMinutes();

    const upcomingClasses = [];

    // Get unique semesters from user's courses
    const userSemesters = [...new Set(courses.map(c => c.semester))];

    userSemesters.forEach(semester => {
        const semesterTimetable = timetableData[semester];
        if (!semesterTimetable) return;

        // Check each course in user's list
        courses.forEach(userCourse => {
            if (userCourse.semester !== semester) return;

            const courseTimes = semesterTimetable[userCourse.code];
            if (!courseTimes) return;

            courseTimes.forEach(classTime => {
                if (classTime.day === currentDay) {
                    const classMinutes = parseClassTime(classTime.time);
                    const timeDiff = classMinutes - currentMinutes;

                    // Class is upcoming (within next 10 minutes) and hasn't been notified
                    if (timeDiff > 0 && timeDiff <= 10) {
                        const notificationKey = `${userCourse.code}-${currentDay}-${classTime.time}`;

                        if (!notifiedClasses.has(notificationKey)) {
                            upcomingClasses.push({
                                course: userCourse,
                                classTime: classTime,
                                minutesUntil: timeDiff,
                                notificationKey: notificationKey
                            });
                        }
                    }

                    // Reset notification if class time has passed
                    if (timeDiff < -60) { // 1 hour after class
                        const notificationKey = `${userCourse.code}-${currentDay}-${classTime.time}`;
                        notifiedClasses.delete(notificationKey);
                    }
                }
            });
        });
    });

    return upcomingClasses;
}

function sendNotification(classInfo) {
    const { course, classTime, minutesUntil } = classInfo;

    const title = `🔔 Class Starting Soon!`;
    const body = `${course.name} starts in ${minutesUntil} minute${minutesUntil !== 1 ? 's' : ''}\n📍 ${classTime.room}\n👨‍🏫 ${classTime.teacher}`;

    // Browser notification
    if ('Notification' in window && Notification.permission === 'granted') {
        const notification = new Notification(title, {
            body: body,
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%231a4d7a"/><text x="50" y="70" font-size="60" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial">N</text></svg>',
            badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%231a4d7a"/></svg>',
            tag: classInfo.notificationKey,
            requireInteraction: false,
            silent: false
        });

        notification.onclick = () => {
            window.focus();
            notification.close();
        };

        // Auto-close after 5 seconds
        setTimeout(() => notification.close(), 5000);
    }

    // In-app toast notification
    showToast(`${course.name} starts in ${minutesUntil} min at ${classTime.room}`);

    // Mark as notified
    notifiedClasses.add(classInfo.notificationKey);
}

function checkUpcomingClasses() {
    const upcomingClasses = getUpcomingClasses();

    upcomingClasses.forEach(classInfo => {
        sendNotification(classInfo);
    });
}

function startClassNotifications() {
    // Check immediately
    checkUpcomingClasses();

    // Then check every minute
    notificationInterval = setInterval(checkUpcomingClasses, 60000);

    // Update clock display
    updateClockDisplay();
    setInterval(updateClockDisplay, 1000);
}

function updateClockDisplay() {
    const clockEl = document.getElementById('pakistanTime');
    if (clockEl) {
        const pakistanTime = getPakistanTime();
        const timeStr = pakistanTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        const dateStr = pakistanTime.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        clockEl.innerHTML = `
                    <div style="font-size: 14px; font-weight: 600; color: var(--primary);">${timeStr}</div>
                    <div style="font-size: 11px; color: var(--text-secondary);">${dateStr} (PKT)</div>
                `;
    }
}

function getTodaySchedule() {
    const pakistanTime = getPakistanTime();
    const currentDay = getDayOfWeek(pakistanTime);
    const currentMinutes = pakistanTime.getHours() * 60 + pakistanTime.getMinutes();

    const todayClasses = [];

    const userSemesters = [...new Set(courses.map(c => c.semester))];

    userSemesters.forEach(semester => {
        const semesterTimetable = timetableData[semester];
        if (!semesterTimetable) return;

        courses.forEach(userCourse => {
            if (userCourse.semester !== semester) return;

            const courseTimes = semesterTimetable[userCourse.code];
            if (!courseTimes) return;

            courseTimes.forEach(classTime => {
                if (classTime.day === currentDay) {
                    const classMinutes = parseClassTime(classTime.time);
                    todayClasses.push({
                        course: userCourse,
                        time: classTime.time,
                        room: classTime.room,
                        teacher: classTime.teacher,
                        isPast: classMinutes < currentMinutes,
                        isCurrent: classMinutes <= currentMinutes && classMinutes + 50 > currentMinutes
                    });
                }
            });
        });
    });

    return todayClasses.sort((a, b) => parseClassTime(a.time) - parseClassTime(b.time));
}

function showTodaySchedule() {
    const schedule = getTodaySchedule();

    if (schedule.length === 0) {
        showToast('📅 No classes scheduled for today!');
        return;
    }

    const scheduleHtml = schedule.map(cls => `
                <div style="padding: 12px; background: ${cls.isCurrent ? '#d1fae5' : cls.isPast ? '#f3f4f6' : 'white'}; border-radius: 8px; margin-bottom: 8px; border-left: 4px solid ${cls.isCurrent ? '#2d7a4f' : cls.isPast ? '#9ca3af' : 'var(--primary)'};">
                    <div style="font-weight: 700; color: var(--primary); margin-bottom: 4px;">
                        ${cls.isCurrent ? '🟢 ' : cls.isPast ? '✓ ' : '⏰ '}${cls.time} - ${cls.course.name}
                    </div>
                    <div style="font-size: 12px; color: var(--text-secondary);">
                        📍 ${cls.room}<br>
                        👨‍🏫 ${cls.teacher}
                    </div>
                </div>
            `).join('');

    const modal = document.createElement('div');
    modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            `;

    modal.innerHTML = `
                <div style="background: white; border-radius: 16px; padding: 30px; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <h3 style="font-family: 'Crimson Pro', serif; font-size: 24px; color: var(--primary); margin: 0;">📅 Today's Schedule</h3>
                        <button onclick="this.closest('div').parentElement.remove()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: var(--text-secondary);">×</button>
                    </div>
                    ${scheduleHtml}
                </div>
            `;

    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };

    document.body.appendChild(modal);
}