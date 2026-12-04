funtion startEdit(id) {
    const student = student.find(s => s.id == id);

    if (!student) {
        console.error("Student not found");
        return;
    }

    document.getElementById('student-id').value = student.id;
    document.getElementById('name').value = student.name;
    document.getElementById('course').value = student.course;
    document.getElementById('year').value = student.year_level;

    document.getElementById('save-btn').textContent = 'Update Student';
    document.getElementById('cancel-btn').hidden = false;
    document.getElementById('student-form').scrollIntoView({ behavior: 'smooth' });
}

async function updateStudent(id, data) {
    try {
        const response = await apiRequest("update.php", "PUT", {
            id: id,
            name: data.name,
            course: data.course,
            year_level: data.year_level
        });

        if (response.success) {
            resetForm();
            renderTable(); 
        } else {
            alert(response.message || "Failed to update student.");
        }
    } catch (error) {
        console.error("Error updating student:", error);
        alert("An error occurred while updating the student.");
    }
}

document.getElementById('cancel-btn').addEventListener('click', resetForm);

function resetForm() {
    document.getElementById('student-form').reset();
    document.getElementById('student-id').value = '';
    document.getElementById('save-btn').textContent = 'Add Student';
    document.getElementById('cancel-btn').hidden = true;
}