// Member 4: Update feature
function startEdit(id) {
    const target = students.find((s) => Number(s.id) === Number(id));
    if (!target) return;

    document.getElementById("student-id").value = target.id;
    document.getElementById("name").value = target.name;
    document.getElementById("course").value = target.course;
    document.getElementById("year").value = target.year_level;
    document.getElementById("save-btn").textContent = "Update Student";
    document.getElementById("cancel-btn").hidden = false;
    document.getElementById("name").focus();
}

async function updateStudent(id, data) {
    try {
        const result = await apiRequest("update.php", "PUT", {
            id: Number(id),
            name: data.name,
            course: data.course,
            year_level: data.year_level
        });

        if (!result.success) {
            alert(result.message || "Failed to update student.");
            return;
        }

        resetForm();
        renderTable(document.getElementById("search").value);
    } catch (err) {
        console.error("Error updating student:", err);
        alert("Could not reach the server.");
    }
}

document.getElementById("cancel-btn").addEventListener("click", resetForm);
