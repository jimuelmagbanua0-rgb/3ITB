let editingStudentId = null;

function startEdit(id) {
    const target = (students || []).find((s) => Number(s.id) === Number(id));
    if (!target) return;

    editingStudentId = Number(target.id);

    const idInput = document.getElementById("student-id");
    const nameInput = document.getElementById("name");
    const courseInput = document.getElementById("course");
    const yearInput = document.getElementById("year");
    const saveBtn = document.getElementById("save-btn");
    const cancelBtn = document.getElementById("cancel-btn");

    if (idInput) idInput.value = target.id;
    if (nameInput) nameInput.value = target.name;
    if (courseInput) courseInput.value = target.course;
    if (yearInput) yearInput.value = target.year_level;
    if (saveBtn) saveBtn.textContent = "Update Student";
    if (cancelBtn) cancelBtn.hidden = false;
    if (nameInput) nameInput.focus();
}

function resetEditForm() {
    editingStudentId = null;

    const form = document.getElementById("student-form");
    const idInput = document.getElementById("student-id");
    const saveBtn = document.getElementById("save-btn");
    const cancelBtn = document.getElementById("cancel-btn");

    if (form) form.reset();
    if (idInput) idInput.value = "";
    if (saveBtn) saveBtn.textContent = "Add Student";
    if (cancelBtn) cancelBtn.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("student-form");
    const cancelBtn = document.getElementById("cancel-btn");

    if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
            resetEditForm();
        });
    }

    if (form) {
        form.addEventListener("submit", async (e) => {
            const idInput = document.getElementById("student-id");
            const activeId = editingStudentId || (idInput && idInput.value ? Number(idInput.value) : null);
            if (!activeId) return;

            e.preventDefault();
            e.stopImmediatePropagation();

            const name = (document.getElementById("name")?.value || "").trim();
            const course = (document.getElementById("course")?.value || "").trim();
            const year_level = Number(document.getElementById("year")?.value || 0);

            try {
                const result = await apiRequest("update.php", "PUT", {
                    id: activeId,
                    name,
                    course,
                    year_level
                });

                if (!result || !result.success) {
                    alert((result && result.message) || "Failed to update student");
                    return;
                }

                resetEditForm();
                const searchValue = document.getElementById("search")?.value || "";
                if (typeof renderTable === "function") {
                    await renderTable(searchValue);
                }
            } catch (err) {
                console.error("Error updating student:", err);
                alert("Failed to update student");
            }
        }, true);
    }
});