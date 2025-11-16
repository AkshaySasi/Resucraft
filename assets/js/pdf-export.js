// PDF Export Functionality using html2pdf.js

function downloadPDF() {
    // Get the resume preview element
    const element = document.querySelector('.print_area');

    if (!element) {
        alert('Resume preview not found. Please fill in your details first.');
        return;
    }

    // Get user's name for filename
    const firstName = document.querySelector('.firstname')?.value || 'Resume';
    const lastName = document.querySelector('.lastname')?.value || '';
    const filename = `${firstName}_${lastName}_Resume.pdf`.replace(/\s+/g, '_');

    // Show loading state
    const downloadBtn = event.target.closest('button');
    const originalHTML = downloadBtn.innerHTML;
    downloadBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating PDF...';
    downloadBtn.disabled = true;

    // PDF options
    const opt = {
        margin: [10, 10, 10, 10],
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            letterRendering: true,
            logging: false
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait',
            compress: true
        },
        pagebreak: {
            mode: ['avoid-all', 'css', 'legacy']
        }
    };

    // Generate PDF
    html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
            // Restore button state
            downloadBtn.innerHTML = originalHTML;
            downloadBtn.disabled = false;

            // Show success message
            showNotification('PDF downloaded successfully!', 'success');
        })
        .catch((error) => {
            console.error('PDF generation error:', error);

            // Restore button state
            downloadBtn.innerHTML = originalHTML;
            downloadBtn.disabled = false;

            // Show error message
            showNotification('Error generating PDF. Please try again.', 'error');
        });
}

// Show notification message
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification styles dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        padding: 1.5rem 2rem;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
        font-size: 1.5rem;
        font-weight: 600;
    }

    .notification-content i {
        font-size: 2rem;
    }

    .notification-success {
        border-left: 4px solid var(--clr-success);
    }

    .notification-success i {
        color: var(--clr-success);
    }

    .notification-error {
        border-left: 4px solid #ef4444;
    }

    .notification-error i {
        color: #ef4444;
    }

    @media screen and (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            transform: translateY(-200px);
        }

        .notification.show {
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(notificationStyles);
