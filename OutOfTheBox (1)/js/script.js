// js/script.js

// 1. Initialize Lucide Icons
lucide.createIcons();

// 2. Navbar Scroll Effect (Adds 'glass' effect when scrolling down)
const navbar = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 12) {
        navbar.classList.add('glass', 'border-border', 'shadow-[var(--shadow-soft)]');
        navbar.classList.remove('border-transparent');
    } else {
        navbar.classList.remove('glass', 'border-border', 'shadow-[var(--shadow-soft)]');
        navbar.classList.add('border-transparent');
    }
}, { passive: true });

// 3. Mobile Menu Toggle Logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevents background scrolling
    } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

mobileMenuBtn.addEventListener('click', toggleMenu);

// Close menu when a link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) {
            toggleMenu();
        }
    });
});

// 4. Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('bootb-theme', isDark ? 'dark' : 'light');
});
// 5. Scroll Reveal Animation Logic (Intersection Observer)
// This replaces Framer Motion to animate elements as they enter the viewport
const revealElements = document.querySelectorAll('.reveal-on-scroll');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Stop observing once it's visible so the animation only happens once
            observer.unobserve(entry.target);
        }
    });
}, {
    root: null,
    threshold: 0.1, // Triggers when 10% of the element is visible
    rootMargin: "0px 0px -50px 0px" 
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Re-initialize Lucide Icons for the new elements added
lucide.createIcons();
// 6. Gallery Modal Logic
const galleryImages = [
    { src: 'assets/images/gallery-1.png', alt: 'Children building a cardboard tower together' },
    { src: 'assets/images/gallery-2.png', alt: 'A completed truss bridge model' },
    { src: 'assets/images/gallery-3.png', alt: 'Kids testing a working crane with pulleys' },
    { src: 'assets/images/gallery-4.png', alt: 'A colourful paper city built by a team' },
    { src: 'assets/images/gallery-5.png', alt: 'A child proudly holding their finished build' },
    { src: 'assets/images/gallery-6.png', alt: 'Mentor guiding children during a workshop' }
];

let currentGalleryIndex = null;
const galleryModal = document.getElementById('gallery-modal');
const modalImage = document.getElementById('modal-image');

function openGallery(index) {
    currentGalleryIndex = index;
    modalImage.src = galleryImages[index].src;
    modalImage.alt = galleryImages[index].alt;
    
    // Show modal and prevent background scrolling
    galleryModal.classList.remove('hidden');
    galleryModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    galleryModal.classList.add('hidden');
    galleryModal.classList.remove('flex');
    document.body.style.overflow = '';
    currentGalleryIndex = null;
}

function prevGalleryImage(event) {
    if(event) event.stopPropagation(); // Prevents click from bubbling to the background and closing the modal
    if (currentGalleryIndex !== null) {
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
        modalImage.src = galleryImages[currentGalleryIndex].src;
        modalImage.alt = galleryImages[currentGalleryIndex].alt;
    }
}

function nextGalleryImage(event) {
    if(event) event.stopPropagation();
    if (currentGalleryIndex !== null) {
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
        modalImage.src = galleryImages[currentGalleryIndex].src;
        modalImage.alt = galleryImages[currentGalleryIndex].alt;
    }
}

// Add Keyboard Support for the Gallery
window.addEventListener('keydown', (e) => {
    if (currentGalleryIndex === null) return; // Only run if modal is open
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') prevGalleryImage();
    if (e.key === 'ArrowRight') nextGalleryImage();
});

// Re-initialize Lucide Icons 
lucide.createIcons();
// 7. Testimonials Slider Logic
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.testimonial-dot');
const testimonialContainer = document.getElementById('testimonial-container');
let currentSlide = 0;
let slideInterval;

function goToTestimonial(index) {
    if(slides.length === 0) return;
    
    // Hide all
    slides.forEach((slide, i) => {
        slide.classList.add('hidden');
        slide.classList.remove('opacity-100');
        slide.classList.add('opacity-0');
        // Reset dot classes
        dots[i].className = 'testimonial-dot h-2.5 rounded-full transition-all w-2.5 bg-border hover:bg-muted-foreground/40';
    });

    // Show active
    slides[index].classList.remove('hidden');
    // Small delay to allow display:block to apply before changing opacity for CSS transition
    setTimeout(() => {
        slides[index].classList.remove('opacity-0');
        slides[index].classList.add('opacity-100');
    }, 20);
    
    dots[index].className = 'testimonial-dot h-2.5 rounded-full transition-all w-7 bg-secondary';
    currentSlide = index;
}

function nextTestimonial() {
    goToTestimonial((currentSlide + 1) % slides.length);
}

function prevTestimonial() {
    goToTestimonial((currentSlide - 1 + slides.length) % slides.length);
}

function startSlideShow() {
    if(slides.length > 0) {
        slideInterval = setInterval(nextTestimonial, 5000);
    }
}

function stopSlideShow() {
    clearInterval(slideInterval);
}

if(testimonialContainer) {
    testimonialContainer.addEventListener('mouseenter', stopSlideShow);
    testimonialContainer.addEventListener('mouseleave', startSlideShow);
    startSlideShow();
}

// 8. FAQ Accordion Logic
function toggleFaq(index) {
    const content = document.getElementById(`faq-content-${index}`);
    const icon = document.getElementById(`faq-icon-${index}`);
    const isHidden = content.classList.contains('hidden');

    // Close all other FAQs
    document.querySelectorAll('.faq-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.faq-icon').forEach(el => el.style.transform = 'rotate(0deg)');

    if (isHidden) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(45deg)';
    }
}

// 9. Contact Form Logic
function handleRegisterSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');

    // Button loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <span class="inline-flex items-center gap-2">
            Submitting...
        </span>
    `;

    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: new FormData(form)
    })
    .then(response => response.json())
    .then(data => {
        if (data.result === 'success') {
            document.getElementById('register-form').classList.add('hidden');
            document.getElementById('register-success').classList.remove('hidden');
        } else {
            throw new Error(data.error || 'Submission failed');
        }
    })
    .catch(error => {
        console.error('Submission error:', error);
        alert('There was a problem submitting your registration. Please try again or message us on WhatsApp.');
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        lucide.createIcons();
    });
} 
function resetContactForm() {
    document.getElementById('contact-form').reset();
    document.getElementById('contact-success').classList.add('hidden');
    document.getElementById('contact-success').classList.remove('flex');
    document.getElementById('contact-form').classList.remove('hidden');
}

// Re-initialize Lucide Icons 
lucide.createIcons();
// 10. Back to Top Button Logic
const backToTopBtn = document.getElementById('back-to-top-btn');

window.addEventListener('scroll', () => {
    // Show button if scrolled past 600px
    if (window.scrollY > 600) {
        backToTopBtn.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
        backToTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
        // Hide button
        backToTopBtn.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
        backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
}, { passive: true });

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 11. Set Current Copyright Year dynamically
const currentYear = new Date().getFullYear();
document.getElementById('copyright-year').textContent = `© ${currentYear} Build Out Of The Box. All rights reserved.`;

// Note: If any icons are missing in the footer, ensure lucide.createIcons(); 
// is called at the very end of your script.js file.
lucide.createIcons();
// 12. Registration Form Logic
const registerForm = document.getElementById('register-form');
const registerSuccess = document.getElementById('register-success');
const workshopSelect = document.getElementById('workshop');

// Pre-select workshop based on URL parameter (e.g. ?workshop=truss-bridge)
if (workshopSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedWorkshop = urlParams.get('workshop');
    
    if (preselectedWorkshop) {
        // Iterate through options and select the matching one
        Array.from(workshopSelect.options).forEach(option => {
            if (option.value === preselectedWorkshop) {
                option.selected = true;
            }
        });
    }
}

// Handle form submission
// Replace with your actual Google Web App URL from Step 3
const GOOGLE_SCRIPT_URL = 'YOUR_COPIED_WEB_APP_URL_HERE';

function handleRegisterSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');

    // Button loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <span class="inline-flex items-center gap-2">
            Submitting...
        </span>
    `;

    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: new FormData(form)
    })
    .then(response => response.json())
    .then(data => {
        if (data.result === 'success') {
            document.getElementById('register-form').classList.add('hidden');
            document.getElementById('register-success').classList.remove('hidden');
        } else {
            throw new Error(data.error || 'Submission failed');
        }
    })
    .catch(error => {
        console.error('Submission error:', error);
        alert('There was a problem submitting your registration. Please try again or message us on WhatsApp.');
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        lucide.createIcons();
    });
} 

// Reset form to register another child
function resetRegisterForm() {
    if (registerForm && registerSuccess) {
        registerForm.reset();
        
        // Clear the URL parameter so it doesn't stay pre-selected if they refresh
        window.history.replaceState({}, document.title, window.location.pathname);
        
        registerSuccess.classList.add('hidden');
        registerForm.classList.remove('hidden');
    }
}
// 13. Scroll Progress Bar Logic
const scrollProgress = document.getElementById('scroll-progress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = `${scrollPercent}%`;
    }, { passive: true });
}
// Ensure all newly rendered icons are initialized
lucide.createIcons();
