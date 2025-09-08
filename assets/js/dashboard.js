document.addEventListener('DOMContentLoaded', () => {
    const rows = document.querySelectorAll('.student-data tbody tr');

    rows.forEach(row => {
        row.addEventListener('click', () => {
            // Remove 'selected' from all rows
            rows.forEach(r => r.classList.remove('selected'));
            // Add 'selected' to clicked row
            row.classList.add('selected');

            // Optional: log the selected student name
            const name = row.cells[0].innerText;
            console.log("Selected student:", name);
        });
    });
});
