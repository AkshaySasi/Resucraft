// Template Manager - Handles template selection and switching

// Get template from URL parameter
function getSelectedTemplate() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('template') || 'professional'; // default to professional
}

// Apply template class to preview container
function applyTemplate() {
    const selectedTemplate = getSelectedTemplate();
    const previewContainer = document.querySelector('.preview-cnt');

    if (previewContainer) {
        // Remove all template classes
        previewContainer.className = 'preview-cnt';

        // Add selected template class
        previewContainer.classList.add(`template-${selectedTemplate}`);

        // Store selected template in localStorage for persistence
        localStorage.setItem('selectedTemplate', selectedTemplate);

        console.log(`Applied template: ${selectedTemplate}`);
    }
}

// Initialize template on page load
document.addEventListener('DOMContentLoaded', function() {
    applyTemplate();

    // Show template name in UI
    displayTemplateName();
});

// Display current template name
function displayTemplateName() {
    const selectedTemplate = getSelectedTemplate();
    const templateNames = {
        'professional': 'Professional',
        'standard': 'Standard',
        'monotone': 'Monotone',
        'dual-color': 'Dual Color',
        'modern-minimal': 'Modern Minimal',
        'creative': 'Creative',
        'executive': 'Executive',
        'tech': 'Tech/Developer',
        'timeline': 'Timeline',
        'compact': 'Compact'
    };

    const templateName = templateNames[selectedTemplate] || 'Professional';

    // Create or update template indicator
    let indicator = document.querySelector('.template-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'template-indicator';
        const formSection = document.querySelector('#about-sc');
        if (formSection) {
            formSection.insertBefore(indicator, formSection.firstChild);
        }
    }

    indicator.innerHTML = `
        <div class="template-name-badge">
            <i class="fa-solid fa-palette"></i>
            <span>Template: <strong>${templateName}</strong></span>
            <a href="templates.html" class="change-template-link">Change Template</a>
        </div>
    `;
}

// Template configurations for different layouts
const templateConfigs = {
    'professional': {
        layout: 'two-column',
        colorScheme: 'primary',
        sidebar: 'left'
    },
    'standard': {
        layout: 'single-column',
        colorScheme: 'neutral',
        sidebar: 'none'
    },
    'monotone': {
        layout: 'single-column',
        colorScheme: 'monochrome',
        sidebar: 'none'
    },
    'dual-color': {
        layout: 'single-column',
        colorScheme: 'dual',
        sidebar: 'none'
    },
    'modern-minimal': {
        layout: 'single-column',
        colorScheme: 'light',
        sidebar: 'none'
    },
    'creative': {
        layout: 'two-column',
        colorScheme: 'accent',
        sidebar: 'right'
    },
    'executive': {
        layout: 'single-column',
        colorScheme: 'dark',
        sidebar: 'none'
    },
    'tech': {
        layout: 'single-column',
        colorScheme: 'tech',
        sidebar: 'none'
    },
    'timeline': {
        layout: 'timeline',
        colorScheme: 'primary',
        sidebar: 'none'
    },
    'compact': {
        layout: 'compact',
        colorScheme: 'neutral',
        sidebar: 'none'
    }
};

// Get current template configuration
function getTemplateConfig() {
    const selectedTemplate = getSelectedTemplate();
    return templateConfigs[selectedTemplate] || templateConfigs['professional'];
}
