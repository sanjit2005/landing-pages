// University key for data fetching
const UNIVERSITY_KEY = 'shoolini';

// Load university data
async function loadUniversityData() {
    try {
        const [detailsRes, programsRes, feesRes] = await Promise.all([
            fetch('../data/details.json'),
            fetch('../data/programs.json'),
            fetch('../data/fees.json')
        ]);

        const [details, programs, fees] = await Promise.all([
            detailsRes.json(),
            programsRes.json(),
            feesRes.json()
        ]);

        const universityDetails = details[UNIVERSITY_KEY];
        const universityPrograms = programs[UNIVERSITY_KEY];
        const universityFees = fees[UNIVERSITY_KEY];

        // Populate page content
        populatePageContent(universityDetails, universityPrograms, universityFees);
        
        // Initialize form
        initForm(UNIVERSITY_KEY, universityPrograms);
        
        // Initialize modal
        initModal(universityFees);
    } catch (error) {
        console.error('Error loading university data:', error);
    }
}

// Populate page content
function populatePageContent(details, programs, fees) {
    // About section
    const overviewEl = document.getElementById('universityOverview');
    if (overviewEl) {
        overviewEl.textContent = details.overview;
    }

    const establishedEl = document.getElementById('establishedYear');
    if (establishedEl) {
        establishedEl.textContent = details.established;
    }

    // Footer
    const footerLocation = document.getElementById('footerLocation');
    if (footerLocation) {
        footerLocation.textContent = details.location;
    }

    const footerType = document.getElementById('footerType');
    if (footerType) {
        footerType.textContent = details.type;
    }

    // Programs section
    const programsContainer = document.getElementById('programsContainer');
    if (programsContainer) {
        programsContainer.innerHTML = '';
        
        Object.keys(programs).forEach(category => {
            programs[category].forEach(program => {
                const programCard = document.createElement('div');
                programCard.className = 'program-card';
                programCard.innerHTML = `
                    <div class="program-category">${category}</div>
                    <h3 class="program-name">${program.name}</h3>
                    <div class="program-duration">Duration: ${program.duration}</div>
                    <p class="program-description">${program.description}</p>
                `;
                programsContainer.appendChild(programCard);
            });
        });
    }
}

// Initialize modal
function initModal(fees) {
    const modal = document.getElementById('feesModal');
    const viewFeesBtn = document.getElementById('viewFeesBtn');
    const closeBtn = document.querySelector('.modal-close');
    const modalContent = document.getElementById('feesModalContent');

    if (!modal || !viewFeesBtn) return;

    // Populate modal content
    function populateModal() {
        if (!modalContent) return;
        
        const feesList = document.createElement('ul');
        feesList.className = 'fees-list';
        
        Object.keys(fees).forEach(programName => {
            const fee = fees[programName];
            const feeItem = document.createElement('li');
            feeItem.className = 'fee-item';
            feeItem.innerHTML = `
                <h4>${programName}</h4>
                <p><strong>${fee.range}</strong> ${fee.perYear}</p>
            `;
            feesList.appendChild(feeItem);
        });
        
        modalContent.innerHTML = '';
        modalContent.appendChild(feesList);
    }

    // Open modal
    viewFeesBtn.addEventListener('click', () => {
        populateModal();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close on overlay click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadUniversityData);

