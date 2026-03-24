document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('mobile-active')) {
            icon.classList.replace('bx-menu', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('mobile-active')) {
                navLinks.classList.remove('mobile-active');
                mobileToggle.querySelector('i').classList.replace('bx-x', 'bx-menu');
            }
        });
    });

    // --- 3. Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal, .m-card');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 4. Active Link on Scroll ---
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });
    });
});

// --- 5. Modals Management ---

// Expose modal functions to the global scope since they are called from inline onclick attributes in HTML
window.openAppointmentModal = function(doctorName = '') {
    const modal = document.getElementById('appointmentModal');
    modal.classList.add('active');
    
    // Set specialty/doctor if passed
    if (doctorName) {
        const select = document.getElementById('appSpecialty');
        // Find matching option
        for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].text === doctorName) {
                select.selectedIndex = i;
                break;
            }
        }
    }
}

window.openLoginModal = function(e) {
    if (e) e.preventDefault();
    const modal = document.getElementById('loginModal');
    modal.classList.add('active');
}

window.closeModals = function() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeModals();
    }
}

// --- 6. Forms & Toast Notifications ---

window.showToast = function(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

window.submitAppointment = function(e) {
    e.preventDefault();
    // In a real app, this would send data to a server
    
    // Form inputs validation could go here
    const name = document.getElementById('appName').value;
    
    // Close modal
    closeModals();
    
    // Reset form
    document.getElementById('appointmentForm').reset();
    
    // Show success toast
    showToast(`Rendez-vous confirmé pour ${name}. Un email vous a été envoyé.`);
}

window.submitLogin = function(e) {
    e.preventDefault();
    // Simulate auth
    
    // Close modal
    closeModals();
    
    // Reset form
    document.getElementById('loginForm').reset();
    
    // Show success toast simulating redirection
    showToast(`Connexion réussie. Redirection vers l'espace patient...`);
}
