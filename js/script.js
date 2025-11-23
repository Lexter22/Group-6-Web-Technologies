// Page Loader
window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNavbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scrolling for Navigation Links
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

// Active Navigation Link
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Function to show messages
function showMessage(message, type) {
    const messageDiv = document.getElementById('bookingMessage');
    messageDiv.innerHTML = message;
    messageDiv.className = `alert alert-${type === 'success' ? 'success' : 'danger'}`;
}

// Clear validation on input
document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('#bookingForm input, #bookingForm select');
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            const errorDiv = document.getElementById(this.id + '-error');
            if (errorDiv && this.value.trim()) {
                errorDiv.style.display = 'none';
            }
        });
    });
});

// Form Validation and Submission
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Add form-submitted class to show validation styles
            this.classList.add('form-submitted');
            
            const messageDiv = document.getElementById('bookingMessage');
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Clear previous messages
            messageDiv.className = 'alert d-none';
            
            // Get form data
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const destination = document.getElementById('destination').value;
            const package = document.getElementById('package').value;
            const checkIn = document.getElementById('checkIn').value;
            
            // Validation with individual field errors
            let hasErrors = false;
            
            // Clear all error messages first
            document.querySelectorAll('.field-error').forEach(error => {
                error.style.display = 'none';
            });
            
            if (!firstName) {
                document.getElementById('firstName-error').style.display = 'block';
                hasErrors = true;
            }
            
            if (!lastName) {
                document.getElementById('lastName-error').style.display = 'block';
                hasErrors = true;
            }
            
            if (!email) {
                document.getElementById('email-error').textContent = 'Email is required';
                document.getElementById('email-error').style.display = 'block';
                hasErrors = true;
            } else {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    document.getElementById('email-error').textContent = 'Please enter a valid email address';
                    document.getElementById('email-error').style.display = 'block';
                    hasErrors = true;
                }
            }
            
            if (!phone) {
                document.getElementById('phone-error').textContent = 'Phone number is required';
                document.getElementById('phone-error').style.display = 'block';
                hasErrors = true;
            } else {
                const phoneRegex = /^09\d{9}$/;
                if (!phoneRegex.test(phone)) {
                    document.getElementById('phone-error').textContent = 'Please enter a valid Philippine mobile number (09XXXXXXXXX - 11 digits)';
                    document.getElementById('phone-error').style.display = 'block';
                    hasErrors = true;
                }
            }
            
            if (!destination) {
                document.getElementById('destination-error').style.display = 'block';
                hasErrors = true;
            }
            
            if (!package) {
                document.getElementById('package-error').style.display = 'block';
                hasErrors = true;
            }
            
            if (!checkIn) {
                document.getElementById('checkIn-error').textContent = 'Check-in date is required';
                document.getElementById('checkIn-error').style.display = 'block';
                hasErrors = true;
            } else {
                const selectedDate = new Date(checkIn);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate < today) {
                    document.getElementById('checkIn-error').textContent = 'Check-in date cannot be in the past';
                    document.getElementById('checkIn-error').style.display = 'block';
                    hasErrors = true;
                }
            }
            
            if (hasErrors) {
                showMessage('Please correct the errors below and try again.', 'error');
                return;
            }
            
            // Show loading state
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Processing...';
            submitBtn.disabled = true;
            
            // Simulate booking process
            setTimeout(() => {
                const isSuccess = Math.random() > 0.1;
                
                if (isSuccess) {
                    const destinationName = document.querySelector(`#destination option[value="${destination}"]`).textContent;
                    const packageName = document.querySelector(`#package option[value="${package}"]`).textContent;
                    
                    showMessage(
                        `<strong>Salamat ${firstName}!</strong><br>
                        Your booking request has been submitted successfully.<br>
                        <strong>Destination:</strong> ${destinationName}<br>
                        <strong>Package:</strong> ${packageName}<br>
                        <strong>Check-in:</strong> ${new Date(checkIn).toLocaleDateString()}<br>
                        We'll contact you soon at <strong>${email}</strong> to confirm your island adventure!`,
                        'success'
                    );
                    
                    // Reset form and remove validation class
                    this.reset();
                    this.classList.remove('form-submitted');
                } else {
                    showMessage(
                        '<strong>Booking Failed!</strong><br>Sorry, there was an error processing your booking. Please try again or contact us directly at +63 912 345 6789.',
                        'error'
                    );
                }
                
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
            }, 2000);
        });
    }
});

// Set minimum date for check-in to today
document.addEventListener('DOMContentLoaded', function() {
    const checkInInput = document.getElementById('checkIn');
    if (checkInInput) {
        const today = new Date().toISOString().split('T')[0];
        checkInInput.setAttribute('min', today);
    }
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.destination-card, .pricing-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.destination-card, .pricing-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
});

window.addEventListener('scroll', animateOnScroll);

// Mobile Menu Close on Link Click
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
});

// Pricing Card Selection
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.pricing-card .btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.pricing-card');
            const packageName = card.querySelector('.card-title').textContent;
            
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth'
            });
            
            setTimeout(() => {
                const packageSelect = document.getElementById('package');
                if (packageSelect) {
                    const options = packageSelect.options;
                    for (let i = 0; i < options.length; i++) {
                        if (options[i].text.includes(packageName)) {
                            packageSelect.selectedIndex = i;
                            break;
                        }
                    }
                }
            }, 500);
        });
    });
});

// Destination Card Learn More
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.destination-card .btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.destination-card');
            const destinationName = card.querySelector('.card-title').textContent;
            
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth'
            });
            
            setTimeout(() => {
                const destinationSelect = document.getElementById('destination');
                if (destinationSelect) {
                    const options = destinationSelect.options;
                    for (let i = 0; i < options.length; i++) {
                        if (options[i].text.includes(destinationName.split(' ')[0])) {
                            destinationSelect.selectedIndex = i;
                            break;
                        }
                    }
                }
            }, 500);
        });
    });
});