function viewWork() {
  // Smooth scroll to work section (when it's added)
  const workSection = document.getElementById('work');
  if (workSection) {
    workSection.scrollIntoView({ behavior: 'smooth' });
  } else {
    alert("Work section coming soon!");
  }
}

function getInTouch() {
  // Smooth scroll to contact section (when it's added)
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  } else {
    // For now, scroll to about section which has contact info
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

// Burger Menu Toggle Function
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const burgerMenu = document.querySelector('.burger-menu');
  
  navLinks.classList.toggle('active');
  burgerMenu.classList.toggle('active');
}

// Project Navigation
let currentProject = 0;
const projects = [
  {
    title: "RestNest Homes",
    description: "Complete redesign of a home rental platform focusing on user experience and booking optimization. Creating an experience where comfort and homeliness go hand in hand.",
    image: "img/Home.png",
    figmaLink: "https://www.figma.com/design/JP4KRuiIn9PP4sIzApM3bN/Home-Owner-Reservation--Original-?node-id=0-1&t=js68jpdJzFXu7VbT-1"
  },
  {
    title: "Master Bicycle",
    description: "Modern e-commerce website for premium fixed-gear bicycles. Sleek design showcasing the Tsunami Fixed Geared 2024 with minimalist aesthetic and dark theme.",
    image: "img/bike.png",
    figmaLink: "https://www.figma.com/design/6t7pq8v0IbrjdfrsMVD5Uc/Master-bicycle?node-id=0-1&p=f"
  },
  {
    title: "Inatu Chili Sauce",
    description: "Spicy food product website featuring premium chili garlic oil sauce. Dynamic design highlighting the heat and flavor of exotic chillies with vibrant red accents.",
    image: "img/Chili.png",
    figmaLink: "https://www.figma.com/design/95ZnWXdcxttSqSzF2Fut9d/Chili-Garlic?t=js68jpdJzFXu7VbT-1"
  }
];

function updateProject() {
  const projectInfo = document.querySelector('.project-info h3');
  const projectDesc = document.querySelector('.project-info p');
  const projectVisual = document.querySelector('.project-visual');
  const viewProjectBtn = document.querySelector('.project-btn.primary');
  
  if (projectInfo && projectDesc && projectVisual && viewProjectBtn) {
    projectInfo.textContent = projects[currentProject].title;
    projectDesc.textContent = projects[currentProject].description;
    
    // Update the project image
    projectVisual.innerHTML = `<img src="${projects[currentProject].image}" alt="${projects[currentProject].title}" class="project-image" />`;
    
    // Update the View Project button link
    viewProjectBtn.onclick = function() {
      window.open(projects[currentProject].figmaLink, '_blank');
    };
  }
}

function previousProject() {
  currentProject = (currentProject - 1 + projects.length) % projects.length;
  updateProject();
}

function nextProject() {
  currentProject = (currentProject + 1) % projects.length;
  updateProject();
}

// Typing Animation
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Initialize typing animation
function initTypingAnimation() {
  const typingElement = document.getElementById('typingName');
  const name = "Balongkit Jerome";
  
  if (typingElement) {
    // Start typing animation after a short delay
    setTimeout(() => {
      typeWriter(typingElement, name, 150);
    }, 1000);
  }
}

// Close menu when clicking on a link (mobile)
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      const navMenu = document.getElementById('navLinks');
      const burgerMenu = document.querySelector('.burger-menu');
      
      // Close menu on mobile after clicking a link
      if (window.innerWidth <= 768) {
        navMenu.classList.remove('active');
        burgerMenu.classList.remove('active');
      }
    });
  });

  // Initialize project display
  updateProject();
  
  // Initialize typing animation
  initTypingAnimation();
  
  // Initialize contact form
  initContactForm();
  
  // Initialize scroll animations
  initScrollAnimations();
  
  // Initialize navbar scroll effect
  initNavbarScroll();
  
  // Initialize loading screen
  initLoadingScreen();
});

// Contact Form Handling
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      
      // Send email directly
      const submitBtn = contactForm.querySelector('.send-btn');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      // Create mailto link with form data
      const subject = encodeURIComponent(`Portfolio Contact: ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoLink = `mailto:balongkitjerome09@gmail.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Reset form and button after a short delay
      setTimeout(() => {
        alert('Your email client should open with the message pre-filled. Please send the email to complete the process.');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1000);
    });
  }
}

// Scroll-triggered animations using Intersection Observer
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all elements with animation classes
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// Navbar scroll effect
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Smooth scroll for navigation links
function smoothScrollTo(targetId) {
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}

// Enhanced navigation link handling
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      smoothScrollTo(targetId);
    });
  });
});

// Loading screen functionality
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loadingScreen');
  
  // Hide loading screen after page is fully loaded
  window.addEventListener('load', function() {
    setTimeout(() => {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 500);
    }, 1000); // Show loading for at least 1 second
  });
}
