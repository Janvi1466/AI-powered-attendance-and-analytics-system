/* =========================================
   PAGE NAVIGATION
========================================= */

function showPage(pageId, element = null) {

    // Hide every page
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    // Remove active class from navigation
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
    });

    // Add active class to clicked navigation
    if (element) {
        element.classList.add("active");
    }

    // Close mobile sidebar
    document.getElementById("sidebar").classList.remove("open");

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================
   CURRENT DATE
========================================= */

function setDate() {

    const dateElement = document.getElementById("currentDate");

    const today = new Date();

    const options = {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    };

    dateElement.textContent = today.toLocaleDateString(
        "en-IN",
        options
    );
}

setDate();


/* =========================================
   MOBILE SIDEBAR
========================================= */

function toggleSidebar() {

    document
        .getElementById("sidebar")
        .classList.toggle("open");
}


/* =========================================
   DARK MODE
========================================= */

const darkMode = document.getElementById("darkMode");

darkMode.addEventListener("change", function () {

    document.body.classList.toggle(
        "dark",
        this.checked
    );

    localStorage.setItem(
        "darkMode",
        this.checked
    );

});


/* Restore dark mode */

if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark");

    darkMode.checked = true;
}


/* =========================================
   LINE CHART
========================================= */

let attendanceChart;

function createAttendanceChart() {

    const ctx = document
        .getElementById("attendanceChart")
        .getContext("2d");

    attendanceChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],

            datasets: [

                {
                    label: "Attendance",

                    data: [
                        88,
                        91,
                        86,
                        94,
                        90,
                        92,
                        90
                    ],

                    borderColor: "#4f46e5",

                    backgroundColor: "rgba(79,70,229,0.08)",

                    fill: true,

                    tension: 0.4,

                    pointRadius: 3,

                    pointBackgroundColor: "#4f46e5"
                }

            ]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                y: {

                    min: 50,

                    max: 100,

                    ticks: {
                        callback: value => value + "%"
                    },

                    grid: {
                        color: "#eeeeee"
                    }
                },

                x: {

                    grid: {
                        display: false
                    }
                }

            }
        }

    });
}

createAttendanceChart();


/* =========================================
   UPDATE LINE CHART
========================================= */

function updateLineChart() {

    const filter =
        document.getElementById("chartFilter").value;

    if (filter === "7") {

        attendanceChart.data.labels = [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ];

        attendanceChart.data.datasets[0].data = [
            88,
            91,
            86,
            94,
            90,
            92,
            90
        ];

    }

    else if (filter === "30") {

        attendanceChart.data.labels = [
            "Week 1",
            "Week 2",
            "Week 3",
            "Week 4"
        ];

        attendanceChart.data.datasets[0].data = [
            86,
            89,
            92,
            90
        ];

    }

    else {

        attendanceChart.data.labels = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug"
        ];

        attendanceChart.data.datasets[0].data = [
            84,
            87,
            85,
            89,
            91,
            88,
            92,
            90
        ];

    }

    attendanceChart.update();
}


/* =========================================
   DONUT CHART
========================================= */

const donutCtx = document
    .getElementById("attendanceDonut")
    .getContext("2d");

new Chart(donutCtx, {

    type: "doughnut",

    data: {

        labels: [
            "Present",
            "Absent"
        ],

        datasets: [

            {
                data: [
                    108,
                    12
                ],

                backgroundColor: [
                    "#16a34a",
                    "#dc2626"
                ],

                borderWidth: 0
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        cutout: "75%",

        plugins: {
            legend: {
                display: false
            }
        }
    }

});


/* =========================================
   STUDENT CHART
========================================= */

const studentCtx = document
    .getElementById("studentChart")
    .getContext("2d");

new Chart(studentCtx, {

    type: "bar",

    data: {

        labels: [
            "Rahul",
            "Ananya",
            "Rohan",
            "Sneha",
            "Aarav",
            "Priya"
        ],

        datasets: [

            {
                label: "Attendance %",

                data: [
                    68,
                    92,
                    61,
                    95,
                    88,
                    94
                ],

                backgroundColor: [
                    "#dc2626",
                    "#16a34a",
                    "#dc2626",
                    "#16a34a",
                    "#4f46e5",
                    "#16a34a"
                ],

                borderRadius: 5
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            y: {
                beginAtZero: true,
                max: 100,

                ticks: {
                    callback: value => value + "%"
                }
            },

            x: {
                grid: {
                    display: false
                }
            }

        }

    }

});


/* =========================================
   MONTHLY CHART
========================================= */

const monthlyCtx = document
    .getElementById("monthlyChart")
    .getContext("2d");

new Chart(monthlyCtx, {

    type: "line",

    data: {

        labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug"
        ],

        datasets: [

            {
                label: "Attendance",

                data: [
                    84,
                    87,
                    85,
                    89,
                    91,
                    88,
                    92,
                    90
                ],

                borderColor: "#7c3aed",

                backgroundColor:
                    "rgba(124,58,237,0.08)",

                fill: true,

                tension: 0.4
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            y: {
                min: 50,
                max: 100,

                ticks: {
                    callback: value => value + "%"
                }
            },

            x: {
                grid: {
                    display: false
                }
            }

        }

    }

});


/* =========================================
   STUDENT SEARCH
========================================= */

function searchStudents() {

    const search =
        document
            .getElementById("studentSearch")
            .value
            .toLowerCase();

    const rows =
        document
            .querySelectorAll("#studentTableBody tr");

    rows.forEach(row => {

        const text =
            row.innerText.toLowerCase();

        if (text.includes(search)) {
            row.style.display = "";
        }

        else {
            row.style.display = "none";
        }

    });

}


/* =========================================
   ADD STUDENT MODAL
========================================= */

function openModal() {

    document
        .getElementById("studentModal")
        .classList.add("show");
}

function closeModal() {

    document
        .getElementById("studentModal")
        .classList.remove("show");
}


/* =========================================
   ADD STUDENT
========================================= */

function addStudent(event) {

    event.preventDefault();

    const id =
        document.getElementById("newId").value;

    const name =
        document.getElementById("newName").value;

    const course =
        document.getElementById("newCourse").value;


    // Generate initials

    const initials =
        name
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();


    const table =
        document.getElementById("studentTableBody");


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>

            <div class="table-user">

                <div class="student-avatar">
                    ${initials}
                </div>

                ${name}

            </div>

        </td>

        <td>${id}</td>

        <td>${course}</td>

        <td>
            <strong>100%</strong>
        </td>

        <td>
            <span class="badge success">
                Excellent
            </span>
        </td>

        <td>

            <button class="action-btn">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button
                class="action-btn delete"
                onclick="deleteRow(this)">

                <i class="fa-solid fa-trash"></i>

            </button>

        </td>

    `;


    table.appendChild(row);


    closeModal();

    showToast(
        `${name} added successfully!`
    );


    event.target.reset();
}


/* =========================================
   DELETE STUDENT
========================================= */

function deleteRow(button) {

    const row =
        button.closest("tr");

    const confirmed =
        confirm(
            "Are you sure you want to delete this student?"
        );

    if (confirmed) {

        row.remove();

        showToast(
            "Student deleted successfully."
        );

    }

}


/* =========================================
   ATTENDANCE TOGGLE
========================================= */

function toggleAttendance(button) {

    const row =
        button.closest("tr");

    const status =
        row.querySelector(".attendance-toggle");


    if (status.classList.contains("present")) {

        status.classList.remove("present");

        status.classList.add("absent");

        status.innerHTML = `
            <i class="fa-solid fa-xmark"></i>
            Absent
        `;

    }

    else {

        status.classList.remove("absent");

        status.classList.add("present");

        status.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Present
        `;

    }

}


/* =========================================
   MARK ALL PRESENT
========================================= */

function markAllPresent() {

    const statuses =
        document.querySelectorAll(
            ".attendance-toggle"
        );

    statuses.forEach(status => {

        status.classList.remove("absent");

        status.classList.add("present");

        status.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Present
        `;

    });

    showToast(
        "All students marked present."
    );

}


/* =========================================
   TOAST NOTIFICATION
========================================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");


    toastMessage.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =========================================
   EXPORT CSV
========================================= */

function exportCSV() {

    const data = [

        ["Student ID", "Student Name", "Course", "Attendance", "Status"],

        ["ST001", "Rahul Sharma", "AI & DS", "68%", "At Risk"],

        ["ST002", "Ananya Mehta", "AI & DS", "92%", "Excellent"],

        ["ST003", "Rohan Patel", "AI & DS", "61%", "Critical"],

        ["ST004", "Sneha Kulkarni", "AI & DS", "95%", "Excellent"]

    ];


    const csv =
        data
            .map(row =>
                row.join(",")
            )
            .join("\n");


    const blob =
        new Blob(
            [csv],
            {
                type: "text/csv"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "attendance_report.csv";


    link.click();


    URL.revokeObjectURL(url);


    showToast(
        "CSV report downloaded!"
    );

}