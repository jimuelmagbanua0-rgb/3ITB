// Member 2: Create feature
const studentForm = document.getElementById("student-form");

function resetForm() {
    studentForm.reset();
    document.getElementById("student-id").value = "";
    document.getElementById("save-btn").textContent = "Add Student";
    document.getElementById("cancel-btn").hidden = true;
}

async function addStudent(student) {
    try {
        const result = await apiRequest("create.php", "POST", student);
        if (result.success) {
            resetForm();
            renderTable(document.getElementById("search").value);
        } else {
            alert(result.message || "Failed to add student.");
        }
    } catch (err) {
        console.error("Error adding student:", err);
        alert("Could not reach the server.");
    }
}

studentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const year = parseInt(document.getElementById("year").value, 10);

    if (name === "" || course === "") {
        alert("Name and course are required.");
        return;
    }
    if (isNaN(year) || year < 1 || year > 5) {
        alert("Year level must be between 1 and 5.");
        return;
    }

    const data = { name, course, year_level: year };
    const id = document.getElementById("student-id").value;

    if (id) {
        updateStudent(id, data);   // Member 4's function
    } else {
        addStudent(data);
    }
});
