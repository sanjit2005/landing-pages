// Shared form handler for lead capture
const WEBHOOK_URL = "https://eoxqbq083oeeh0o.m.pipedream.net";

// Indian states list
const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry"
];

// Initialize form with university-specific data
function initForm(universityKey, programs) {
  const form = document.getElementById('leadForm');
  if (!form) return;

  // Populate state dropdown
  const stateSelect = document.getElementById('state');
  if (stateSelect) {
    stateSelect.innerHTML = '<option value="">Select State</option>';
    INDIAN_STATES.forEach(state => {
      const option = document.createElement('option');
      option.value = state;
      option.textContent = state;
      stateSelect.appendChild(option);
    });
  }

  // Populate program dropdown
  const programSelect = document.getElementById('program');
  if (programSelect && programs) {
    programSelect.innerHTML = '<option value="">Select Program</option>';
    Object.keys(programs).forEach(category => {
      const optgroup = document.createElement('optgroup');
      optgroup.label = category.charAt(0).toUpperCase() + category.slice(1);
      programs[category].forEach(program => {
        const option = document.createElement('option');
        option.value = program.name;
        option.textContent = `${program.name} (${program.duration})`;
        optgroup.appendChild(option);
      });
      programSelect.appendChild(optgroup);
    });
  }

  // Populate year dropdown
  const yearSelect = document.getElementById('year');
  if (yearSelect) {
    const currentYear = new Date().getFullYear();
    yearSelect.innerHTML = '<option value="">Select Year</option>';
    for (let i = currentYear; i <= currentYear + 2; i++) {
      const option = document.createElement('option');
      option.value = i;
      option.textContent = i;
      yearSelect.appendChild(option);
    }
  }

  // Form submission handler
  form.addEventListener('submit', handleFormSubmit);
}

// Validate form fields
function validateForm(formData) {
  const errors = [];

  // Name validation
  if (!formData.get('name') || formData.get('name').trim().length < 2) {
    errors.push('Please enter a valid full name');
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.get('email') || !emailRegex.test(formData.get('email'))) {
    errors.push('Please enter a valid email address');
  }

  // Mobile validation (10 digits, Indian)
  const mobileRegex = /^[6-9]\d{9}$/;
  if (!formData.get('mobile') || !mobileRegex.test(formData.get('mobile'))) {
    errors.push('Please enter a valid 10-digit Indian mobile number');
  }

  // State validation
  if (!formData.get('state')) {
    errors.push('Please select your state');
  }

  // Program validation
  if (!formData.get('program')) {
    errors.push('Please select a program of interest');
  }

  // Year validation
  if (!formData.get('year')) {
    errors.push('Please select year of admission');
  }

  // Consent validation
  if (!formData.get('consent')) {
    errors.push('Please provide consent to proceed');
  }

  return errors;
}

// Handle form submission
async function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.textContent;

  // Validate form
  const errors = validateForm(formData);
  if (errors.length > 0) {
    alert('Please fix the following errors:\n' + errors.join('\n'));
    return;
  }

  // Prepare payload
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    mobile: formData.get('mobile'),
    state: formData.get('state'),
    program: formData.get('program'),
    year: formData.get('year'),
    consent: formData.get('consent') === 'on',
    timestamp: new Date().toISOString(),
    source: window.location.pathname
  };

  // Disable submit button
  submitButton.disabled = true;
  submitButton.textContent = 'Submitting...';

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      alert('Thank you! Your information has been submitted successfully. We will contact you soon.');
      form.reset();
    } else {
      throw new Error('Submission failed');
    }
  } catch (error) {
    console.error('Form submission error:', error);
    alert('Sorry, there was an error submitting your form. Please try again later or contact us directly.');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }
}

