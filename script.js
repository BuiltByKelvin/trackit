   // Mobile menu toggle
   const hamburger = document.querySelector('.hamburger');
   const navLinks = document.querySelector('.nav-links');

   hamburger.addEventListener('click', () => {
       navLinks.classList.toggle('active');
   });

   // Close menu when clicking a link
   document.querySelectorAll('.nav-links a').forEach(link => {
       link.addEventListener('click', () => {
           navLinks.classList.remove('active');
       });
   });

   // Navbar background change on scroll
   window.addEventListener('scroll', () => {
       const navbar = document.querySelector('.navbar');
       if (window.scrollY > 50) {
           navbar.classList.add('scrolled');
       } else {
           navbar.classList.remove('scrolled');
       }
   });

     // Testimonial Slider
     document.addEventListener('DOMContentLoaded', function() {
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.dot');
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        // Auto slide every 5 seconds
        setInterval(nextSlide, 5000);
        
        // Click on dots to navigate
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });
    });

     // FAQ Accordion
     document.addEventListener('DOMContentLoaded', function() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const isActive = question.classList.contains('active');
                
                // Close all other items
                faqQuestions.forEach(q => {
                    if (q !== question) {
                        q.classList.remove('active');
                        q.nextElementSibling.style.maxHeight = null;
                    }
                });
                
                // Toggle current item
                if (isActive) {
                    question.classList.remove('active');
                    answer.style.maxHeight = null;
                } else {
                    question.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        });
    });

     // Newsletter Form Submission
     document.addEventListener('DOMContentLoaded', function() {
        const newsletterForm = document.querySelector('.newsletter-form');
        const formMessage = document.querySelector('.form-message');
        
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input');
            
            // Simple validation
            if (emailInput.value === '' || !emailInput.value.includes('@')) {
                formMessage.textContent = 'Please enter a valid email address';
                formMessage.classList.remove('success');
                formMessage.classList.add('error');
            } else {
                // In a real application, you would send this to your server
                formMessage.textContent = 'Thank you for subscribing!';
                formMessage.classList.remove('error');
                formMessage.classList.add('success');
                emailInput.value = '';
                
                // Reset message after 5 seconds
                setTimeout(() => {
                    formMessage.classList.remove('success');
                    formMessage.textContent = '';
                }, 5000);
            }
        });
    });


     // Footer Mobile Menu
     document.addEventListener('DOMContentLoaded', function() {
        if (window.innerWidth <= 768) {
            const footerColumns = document.querySelectorAll('.footer-column');
            
            footerColumns.forEach(column => {
                const heading = column.querySelector('h3');
                const content = column.querySelector('ul, p, div:not(.footer-logo)');
                
                // Wrap content in a div for easier height control
                const contentWrapper = document.createElement('div');
                contentWrapper.className = 'footer-column-content';
                content.parentNode.insertBefore(contentWrapper, content);
                contentWrapper.appendChild(content);
                
                // Add toggle functionality
                heading.innerHTML += '<i class="fas fa-chevron-down"></i>';
                heading.classList.add('footer-mobile-menu');
                
                heading.addEventListener('click', () => {
                    heading.classList.toggle('active');
                    if (heading.classList.contains('active')) {
                        contentWrapper.style.maxHeight = contentWrapper.scrollHeight + 'px';
                    } else {
                        contentWrapper.style.maxHeight = null;
                    }
                });
            });
        }
    });