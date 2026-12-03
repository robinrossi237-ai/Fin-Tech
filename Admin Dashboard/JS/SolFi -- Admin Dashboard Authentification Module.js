 // DOM Elements
 const authForm = document.getElementById('authForm');
 const confirmBtn = document.getElementById('confirmBtn');
 const tryAgainBtn = document.getElementById('tryAgainBtn');
 const enterDashboardBtn = document.getElementById('enterDashboardBtn');
 const togglePassword = document.querySelector('.toggle-password');
 const passwordInput = document.getElementById('adminPassword');
 const welcomeMessage = document.getElementById('welcomeMessage');
 const attemptsCounter = document.getElementById('attemptsCounter');
 const attemptsLeftSpan = document.getElementById('attemptsLeft');
 const authOverlay = document.querySelector('.auth-overlay');

 // State containers
 const formState = authForm;
 const loadingState = document.getElementById('loadingState');
 const errorState = document.getElementById('errorState');
 const successState = document.getElementById('successState');
 const blockedState = document.getElementById('blockedState');

 // Configuration
 const ADMIN_CREDENTIALS = {
     name: "Admin",
     age: 30,
     password: "solfi123"
 };
 const MAX_ATTEMPTS = 3;
 let attempts = 0;
 let isBlocked = false;


 // Form submission
 authForm.addEventListener('submit', (e) => {
     e.preventDefault();
     
     if (isBlocked) return;
     
     // Show loading state
     showState('loading');
     
     // Simulate server verification delay
     setTimeout(() => {
         verifyCredentials();
     }, 1500);
 });

 // Try again button
 tryAgainBtn.addEventListener('click', () => {
     showState('form');
 });

 // Enter dashboard button
 enterDashboardBtn.addEventListener('click', () => {
     authOverlay.style.animation = 'fadeOut 0.5s ease forwards';
     setTimeout(() => {
         authOverlay.style.display = 'none';
         document.body.style.backdropFilter = 'none';
         // Here you would typically load your dashboard content
         alert("Dashboard access granted! Loading admin content...");
     }, 500);
 });

 function verifyCredentials() {
     const name = document.getElementById('adminName').value.trim();
     const age = parseInt(document.getElementById('adminAge').value);
     const password = document.getElementById('adminPassword').value;

     // Check if blocked
     if (attempts >= MAX_ATTEMPTS) {
         blockAccess();
         return;
     }

     // Validate credentials
     if (name === ADMIN_CREDENTIALS.name && 
         age === ADMIN_CREDENTIALS.age && 
         password === ADMIN_CREDENTIALS.password) {
         
         // Successful login
         welcomeMessage.textContent = `Welcome back, ${name}!`;
         showState('success');
         attempts = 0; // Reset attempts on success
     } else {
         // Failed attempt
         attempts++;
         updateAttemptsCounter();
         
         if (attempts >= MAX_ATTEMPTS) {
             blockAccess();
         } else {
             showState('error');
         }
     }
 }

 function showState(state) {
     // Hide all states first
     formState.style.display = 'none';
     loadingState.style.display = 'none';
     errorState.style.display = 'none';
     successState.style.display = 'none';
     blockedState.style.display = 'none';

     // Show selected state
     switch (state) {
         case 'form':
             formState.style.display = 'flex';
             break;
         case 'loading':
             loadingState.style.display = 'flex';
             break;
         case 'error':
             errorState.style.display = 'flex';
             attemptsCounter.style.display = 'block';
             break;
         case 'success':
             successState.style.display = 'flex';
             attemptsCounter.style.display = 'none';
             break;
         case 'blocked':
             blockedState.style.display = 'flex';
             attemptsCounter.style.display = 'none';
             break;
     }
 }

 function updateAttemptsCounter() {
     attemptsLeftSpan.textContent = MAX_ATTEMPTS - attempts;
     attemptsCounter.style.display = attempts > 0 ? 'block' : 'none';
 }

 function blockAccess() {
     isBlocked = true;
     showState('blocked');
     document.querySelector('.auth-overlay').style.backdropFilter = 'blur(12px)';
 }

 // Initialize
 showState('form');