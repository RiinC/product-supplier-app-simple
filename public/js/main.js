// Main JavaScript file for Product Supplier App

document.addEventListener('DOMContentLoaded', function () {
    // Auto-hide alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(function (alert) {
        setTimeout(function () {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });

    // Handle delete actions
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(function (button) {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const message = this.getAttribute('data-confirm-delete') || 'Are you sure you want to delete this item?';
            const url = this.getAttribute('data-url');

            if (confirm(message)) {
                // Show loading state only for delete operations
                const originalText = this.innerHTML;
                this.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Deleting...';
                this.disabled = true;

                fetch(url, { method: 'DELETE' })
                    .then(response => {
                        if (response.ok) {
                            window.location.reload();
                        } else {
                            throw new Error('Delete failed');
                        }
                    })
                    .catch(error => {
                        console.error('Delete error:', error);
                        this.innerHTML = originalText;
                        this.disabled = false;
                        alert('Failed to delete item. Please try again.');
                    });
            }
        });
    });

    // Form validation
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(function (form) {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });

    // Auto-focus on first input in forms
    const firstInput = document.querySelector('form input:not([type="hidden"]):not([readonly])');
    if (firstInput) {
        firstInput.focus();
    }

    // Loading states for form submit buttons only
    const submitButtons = document.querySelectorAll('button[type="submit"]:not(.delete-btn)');
    submitButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const form = this.closest('form');
            if (form && form.checkValidity()) {
                // Only show loading for actual form submissions
                const originalText = this.innerHTML;
                this.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Processing...';
                this.disabled = true;

                // Store original text for potential restoration
                this.dataset.originalText = originalText;

                // Re-enable button after a timeout in case of errors
                setTimeout(() => {
                    if (this.disabled && this.dataset.originalText) {
                        this.innerHTML = this.dataset.originalText;
                        this.disabled = false;
                    }
                }, 5000); // 5 second timeout
            }
        });
    });

    // Handle form submission events to clear loading states
    const forms = document.querySelectorAll('form');
    forms.forEach(function (form) {
        form.addEventListener('submit', function () {
            // Clear any existing loading states when form actually submits
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn && submitBtn.dataset.originalText) {
                setTimeout(() => {
                    submitBtn.innerHTML = submitBtn.dataset.originalText;
                    submitBtn.disabled = false;
                }, 1000); // Clear loading state after 1 second
            }
        });
    });

    // Clear loading states on page unload (in case of redirects)
    window.addEventListener('beforeunload', function () {
        const submitButtons = document.querySelectorAll('button[type="submit"]');
        submitButtons.forEach(function (button) {
            if (button.dataset.originalText) {
                button.innerHTML = button.dataset.originalText;
                button.disabled = false;
            }
        });
    });
});

// Utility functions
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);

        // Auto-hide after 5 seconds
        setTimeout(function () {
            const bsAlert = new bootstrap.Alert(alertDiv);
            bsAlert.close();
        }, 5000);
    }
}

// Search functionality
function filterTable(inputId, tableId) {
    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);

    if (input && table) {
        input.addEventListener('keyup', function () {
            const filter = this.value.toLowerCase();
            const rows = table.getElementsByTagName('tr');

            for (let i = 1; i < rows.length; i++) {
                const row = rows[i];
                const text = row.textContent.toLowerCase();

                if (text.indexOf(filter) > -1) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            }
        });
    }
}
