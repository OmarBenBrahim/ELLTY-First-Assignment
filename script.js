
document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    const selectAll = document.getElementById('selectAll');
    const pages = [
        document.getElementById('page1'),
        document.getElementById('page2'),
        document.getElementById('page3'),
        document.getElementById('page4')
    ].filter(Boolean);

    // Guard in case elements are missing
    if (!form || !selectAll || pages.length === 0) return;

    let bulkUpdating = false;

    // When selectAll is changed, toggle all page checkboxes
    selectAll.addEventListener('change', () => {
        bulkUpdating = true;
        pages.forEach(cb => cb.checked = selectAll.checked);
        bulkUpdating = false;
    });

    // When any page checkbox changes, update selectAll accordingly
    pages.forEach(cb => cb.addEventListener('change', () => {
        if (bulkUpdating) return;
        // If any page is unchecked, ensure selectAll is unchecked
        if (pages.some(p => !p.checked)) {
            selectAll.checked = false;
        } else {
            // All pages are checked -> mark selectAll checked
            selectAll.checked = true;
        }
    }));

    // On submit: show a message and reset the form
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Show the submission message - using alert per request
        alert('Form submitted');
        // Reset the form to initial state
        form.reset();
        // Ensure UI state is consistent (selectAll may need explicit reset)
        selectAll.checked = false;
    });
})