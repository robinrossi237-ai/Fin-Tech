

// Initialize Job Carousel with multi-select
function initJobCarousel() {
    const carousel = document.querySelector('.job-carousel');
    const selectedJobsDisplay = document.getElementById('selectedJobsDisplay');
    const selectedJobsInput = document.getElementById('selectedJobs');
    let selectedJobs = [];
    
    // Clear and initialize display
    selectedJobsDisplay.innerHTML = '<p>No jobs selected</p>';
    
    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.innerHTML = `
            <img src="${job.image}" alt="${job.name}">
            <p>${job.name}</p>
        `;
        
        jobCard.addEventListener('click', () => {
            const index = selectedJobs.findIndex(j => j.name === job.name);
            
            if (index !== -1) {
                // Job already selected - remove it
                selectedJobs.splice(index, 1);
                jobCard.classList.remove('selected');
                jobCard.removeAttribute('data-selected-index');
            } else {
                // Add new job if less than 3 selected
                if (selectedJobs.length < 3) {
                    selectedJobs.push(job);
                    jobCard.classList.add('selected');
                    jobCard.setAttribute('data-selected-index', selectedJobs.length);
                } else {
                    alert('You can select a maximum of 3 jobs');
                    return;
                }
            }
            
            // Update the display
            updateSelectedJobsDisplay(selectedJobs, selectedJobsDisplay);
            
            // Update hidden input value
            selectedJobsInput.value = JSON.stringify(selectedJobs.map(j => j.name));
        });
        
        carousel.appendChild(jobCard);
    });
}

// Update the selected jobs display
function updateSelectedJobsDisplay(jobs, container) {
    if (jobs.length === 0) {
        container.innerHTML = '<p>No jobs selected</p>';
        return;
    }
    
    container.innerHTML = '';
    jobs.forEach((job, index) => {
        const tag = document.createElement('div');
        tag.className = 'selected-job-tag';
        tag.innerHTML = `
            ${job.name}
            <span class="remove-job" data-job="${job.name}">
                <i class="fas fa-times"></i>
            </span>
        `;
        container.appendChild(tag);
    });
    
    // Add click handlers for remove buttons
    document.querySelectorAll('.remove-job').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const jobName = btn.getAttribute('data-job');
            removeSelectedJob(jobName);
        });
    });
}

// Remove a selected job
function removeSelectedJob(jobName) {
    const jobCards = document.querySelectorAll('.job-card');
    const selectedJobsInput = document.getElementById('selectedJobs');
    const selectedJobsDisplay = document.getElementById('selectedJobsDisplay');
    
    // Find and remove from selectedJobs array
    const selectedJobs = JSON.parse(selectedJobsInput.value || '[]');
    const updatedJobs = selectedJobs.filter(j => j !== jobName);
    selectedJobsInput.value = JSON.stringify(updatedJobs);
    
    // Update UI
    jobCards.forEach(card => {
        if (card.querySelector('p').textContent === jobName) {
            card.classList.remove('selected');
            card.removeAttribute('data-selected-index');
        }
    });
    
    // Re-render display
    updateSelectedJobsDisplay(
        updatedJobs.map(name => jobs.find(j => j.name === name)),
        selectedJobsDisplay
    );
    
    // Re-number remaining selections
    const remainingSelected = document.querySelectorAll('.job-card.selected');
    remainingSelected.forEach((card, index) => {
        card.setAttribute('data-selected-index', index + 1);
    });
}

// Update form submission to handle multiple jobs
document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate at least one job selected
    const selectedJobs = JSON.parse(document.getElementById('selectedJobs').value || '[]');
    if (selectedJobs.length === 0) {
        alert('Please select at least one occupation');
        return;
    }
    
    // Rest of your validation...
    showConfirmationModal();
});

// Update confirmation modal to show multiple jobs
function showConfirmationModal() {
    // ... existing code ...
    
    // Update the jobs display in the summary
    const selectedJobs = JSON.parse(document.getElementById('selectedJobs').value || '[]');
    userSummary.innerHTML = `
        <!-- other fields... -->
        <p><span>Occupation(s):</span> <span>${selectedJobs.join(', ')}</span></p>
    `;
    
    // ... rest of modal code ...
}



