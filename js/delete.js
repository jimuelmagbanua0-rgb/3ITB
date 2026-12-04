// Member 5: Delete feature
async function deleteStudent(id) {
    const studentId = Number(id);
    if (!studentId) return;

    if (!confirm("Delete this student?")) return;

    try {
        const result = await apiRequest("delete.php", "DELETE", { id: studentId });

        if (!result.success) {
            alert(result.message || "Failed to delete student.");
        }

        // If the deleted student was being edited, clear the form.
        if (Number(document.getElementById("student-id").value) === studentId) {
            resetForm();
        }

        renderTable(document.getElementById("search").value);
    } catch (err) {
        console.error("Error deleting student:", err);
        alert("Could not reach the server.");
    }
}
