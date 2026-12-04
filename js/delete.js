async function deleteStudent(id) {
    const studentId = Number(id);
    if (!studentId) return;

    const target = (typeof students !== "undefined" ? students : []).find(
        (s) => Number(s.id) === studentId
    );
    const label = target && target.name ? `"${target.name}"` : `ID ${studentId}`;

    if (!confirm(`Delete student ${label}?`)) {
        return;
    }

    try {
        const result = await apiRequest("delete.php", "DELETE", { id: studentId });

        if (!result || !result.success) {
            alert((result && result.message) || "Failed to delete student");
            return;
        }

        if (typeof editingStudentId !== "undefined" && Number(editingStudentId) === studentId) {
            if (typeof resetEditForm === "function") {
                resetEditForm();
            }
        }

        const searchValue = document.getElementById("search")?.value || "";
        if (typeof renderTable === "function") {
            await renderTable(searchValue);
        }
    } catch (err) {
        console.error("Error deleting student:", err);
        alert("Failed to delete student");
    }
}