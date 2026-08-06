const studentName = document.getElementById("studentName");
const rollNumber = document.getElementById("rollNumber");
const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");

const totalStudents = document.getElementById("totalStudents");
const presentCount = document.getElementById("presentCount");
const absentCount = document.getElementById("absentCount");

let students = JSON.parse(localStorage.getItem("students")) || [];

// Save Data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Update Statistics
function updateStats() {

    totalStudents.textContent = students.length;

    let present = students.filter(student => student.present > 0).length;
    let absent = students.filter(student => student.absent > 0).length;

    presentCount.textContent = present;
    absentCount.textContent = absent;
}

// Display Students
function displayStudents(data = students) {

    studentList.innerHTML = "";

    data.forEach((student, index) => {

        let total = student.present + student.absent;

        let percentage = total === 0
            ? 0
            : ((student.present / total) * 100).toFixed(0);

        studentList.innerHTML += `
        <tr>

            <td>${student.roll}</td>

            <td>${student.name}</td>

            <td>${student.status}</td>

            <td>${percentage}%</td>

            <td>

                <button class="present"
                onclick="markPresent(${index})">
                Present
                </button>

                <button class="absent"
                onclick="markAbsent(${index})">
                Absent
                </button>

                <button class="delete"
                onclick="deleteStudent(${index})">
                Delete
                </button>

            </td>

        </tr>
        `;
    });

    updateStats();
}

// Add Student
addBtn.addEventListener("click", () => {

    const name = studentName.value.trim();
    const roll = rollNumber.value.trim();

    if (name === "" || roll === "") {
        alert("Please enter all details.");
        return;
    }

    students.push({
        name: name,
        roll: roll,
        status: "Not Marked",
        present: 0,
        absent: 0
    });

    saveData();

    displayStudents();

    studentName.value = "";
    rollNumber.value = "";

});

// First Load
displayStudents();
// Mark Present
function markPresent(index) {

    students[index].present++;

    students[index].status = "Present";

    saveData();

    displayStudents();

}

// Mark Absent
function markAbsent(index) {

    students[index].absent++;

    students[index].status = "Absent";

    saveData();

    displayStudents();

}

// Delete Student
function deleteStudent(index) {

    let confirmDelete = confirm("Do you want to delete this student?");

    if (confirmDelete) {

        students.splice(index, 1);

        saveData();

        displayStudents();

    }

}
// Search Student
const search = document.getElementById("search");

search.addEventListener("keyup", function () {

    const value = search.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.roll.toLowerCase().includes(value)
    );

    displayStudents(filteredStudents);

});


// Download Attendance Report (CSV)
const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", downloadCSV);

function downloadCSV() {

    let csv =
`Roll No,Student Name,Status,Present,Absent,Attendance Percentage\n`;

    students.forEach(student => {

        let total = student.present + student.absent;

        let percentage = total === 0
            ? 0
            : ((student.present / total) * 100).toFixed(0);

        csv += `${student.roll},${student.name},${student.status},${student.present},${student.absent},${percentage}%\n`;

    });

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "Attendance_Report.csv";

    a.click();

    URL.revokeObjectURL(url);

}


// Load Data on Page Refresh
displayStudents();