// Form Handling
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        neighborhood: document.getElementById('neighborhood').value,
        address: document.getElementById('address').value,
        trashDay: document.getElementById('trashDay').value,
        numBins: document.getElementById('numBins').value,
        plan: document.getElementById('plan').value,
        notes: document.getElementById('notes').value
    };
    
    // Prepare mailto link with form data
    const subject = encodeURIComponent('Calican Cleaners Booking Request');
    const body = encodeURIComponent(`
Booking Request from: ${formData.fullName}

Contact Information:
- Phone: ${formData.phone}
- Email: ${formData.email}

Service Details:
- Neighborhood: ${formData.neighborhood}
- Address: ${formData.address}
- Trash Pickup Day: ${formData.trashDay}
- Number of Bins: ${formData.numBins}
- Interested Plan: ${formData.plan}

Additional Notes:
${formData.notes || 'None'}

---
This form was submitted from calicancleaners.github.io
    `);
    
    // Send email and SMS notification
    // Email
    window.location.href = `mailto:californiacancleaners@gmail.com?subject=${subject}&body=${body}`;
    
    // Text message link (SMS)
    setTimeout(() => {
        const smsBody = encodeURIComponent(`Hi Conor! I'm interested in booking your bin cleaning service. My name is ${formData.fullName} and I'm in ${formData.neighborhood}. My trash day is ${formData.trashDay} and I have ${formData.numBins} bins. Interested in: ${formData.plan}. Please let me know next steps!`);
        window.open(`sms:+18312476529?body=${smsBody}`, '_blank');
    }, 500);
    
    // Reset form
    this.reset();
});

// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle (if needed)
function toggleMobileNav() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all plan cards and sections
document.querySelectorAll('.plan-card, .step, .testimonial, .eco-feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Analytics tracking (optional - you can add Google Analytics or similar)
function trackEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
}

// Track button clicks
document.querySelectorAll('.cta-button, .plan-button, .help-button').forEach(btn => {
    btn.addEventListener('click', function() {
        trackEvent('button_click', {
            button_text: this.textContent,
            button_class: this.className
        });
    });
});

// Track form submission
document.getElementById('bookingForm')?.addEventListener('submit', function() {
    trackEvent('form_submission', {
        form_name: 'booking_form'
    });
});