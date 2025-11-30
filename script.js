// View Count Popup
let isOpen = false;

// Increment view count in localStorage
let count = localStorage.getItem('viewCount') || 0;
count++;
localStorage.setItem('viewCount', count);

function toggleViewCount() {
  const popup = document.getElementById('popup');
  const box = document.getElementById('box');
  if (!isOpen) {
    document.getElementById('viewCount').textContent = count;
    popup.style.display = 'block';
    box.textContent = '❌ Close';
    confetti({
      particleCount: 150,
      spread: 100,
      gravity: 3,
      origin: { y: 0.7 }
    });
  } else {
    popup.style.display = 'none';
    box.textContent = '🎁 Open';
  }
  isOpen = !isOpen;
}

 
// Mobile Menu Toggle
// 1. Toggle mobile menu
const packageLink = document.querySelector('.mega-dropdown > .nav-link');
document.getElementById('menu-toggle').addEventListener('click', function () {
  document.getElementById('nav-links').classList.toggle('show');
  packageLink.parentElement.classList.remove('active'); // Close mega menu if open
  if (window.innerWidth <= 768) {
    this.classList.toggle('active');
    document.querySelector('.mega-dropdown').classList.remove('active'); // Close mega menu
  }
});

// 2. Toggle mega menu on mobile
packageLink.addEventListener('click', function (e) {
  if (window.innerWidth <= 768) {
    e.preventDefault(); // Prevent anchor scroll
    this.parentElement.classList.toggle('active'); // Toggle .mega-dropdown.active
  }
});

// 3. Accordion functionality for each h4 region
document.querySelectorAll('.accordion-section h4').forEach(h4 => {
  h4.addEventListener('click', function () {
    if (window.innerWidth <= 768) {
      this.parentElement.classList.toggle('active');
    }
  });
});

// document.addEventListener("click", function (event) {
//   const navLinks = document.getElementById("nav-links");
//   const menuToggle = document.getElementById("menu-toggle");

//   // If navbar is open and click is outside both toggle and nav
//   if (
//     navLinks.classList.contains("show") &&
//     !navLinks.contains(event.target) &&
//     !menuToggle.contains(event.target)
//   ) {
//     navLinks.classList.remove("show");
//   }
// });

  
// const toggle = document.getElementById('menu-toggle');
// const navLinks = document.getElementById('nav-links');

// toggle.addEventListener('click', () => {
//   navLinks.classList.toggle('show');
// });


// 4. Smooth scroll for internal links
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  speed: 800,
  breakpoints: {
    320: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    }
  }
});

const navLinks2 = document.querySelectorAll('#navbar .nav-link');

navLinks2.forEach(link => {
  link.addEventListener('click', function (e) {
    // Remove active from all
    navLinks2.forEach(l => l.classList.remove('active'));

    // Add active to clicked one
    this.classList.add('active');
  });
});


// Top Indian Tour Packages
function toggleIndiaTours() {
  const tourPlaces = document.getElementById("india-tour-places");

  if (tourPlaces.style.display === "grid" || tourPlaces.style.display === "") {
    // Animate close
    gsap.to(tourPlaces, {
      duration: 0.5,
      opacity: 0,
      scaleY: 0,
      ease: "power2.in",
      onComplete: () => {
        tourPlaces.style.display = "none";
      }
    });
  } else {
    // Prepare it for animation
    tourPlaces.style.display = "grid";
    tourPlaces.style.opacity = 0;
    tourPlaces.style.transformOrigin = "top center";
    gsap.fromTo(tourPlaces,
      { opacity: 0, scaleY: 0 },
      {
        duration: 0.6,
        opacity: 1,
        scaleY: 1,
        ease: "power2.out"
      }
    );
  }
}


// Travel Moments Portfolio
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");
    document.querySelectorAll(".portfolio-item").forEach((item) => {
      item.style.display =
        filter === "all" || item.classList.contains(filter) ? "block" : "none";
    });
  });
});

// Simple form handler (optional)
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for contacting us! We'll get back to you soon.");
  this.reset();
});

AOS.init({
  duration: 1000,
  once: true,
});


// Enquiry Form Modal
function openEnquiryForm() {
  document.querySelector(".enquiry-modal-backdrop").style.display = "flex";
}

// Close Enquiry Form Modal
function closeEnquiryForm() {
  document.querySelector(".enquiry-modal-backdrop").style.display = "none";
}

// Enquiry Form Submission
document.getElementById("enquiry-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const destination = document.getElementById("destination").value;
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value.trim();

  const whatsappMessage = `*Enquiry Form Submission*:%0A
*Name:* ${name}%0A
*Email:* ${email}%0A
*Phone:* ${phone}%0A
*Destination:* ${destination}%0A
*Travel Date:* ${date}%0A
*Special Requests:* ${message}`;

  const phoneNumber = "918098594364"; // Replace with your WhatsApp number (e.g., "919876543210")

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
});


// Navbar Mega Menu Mobile Styles
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
  item.addEventListener('click', () => {
    // Remove active from others if you want one at a time
    portfolioItems.forEach(el => el.classList.remove('active'));
    // Add active to clicked item
    item.classList.add('active');

    // Optional: Remove the animation class after animation ends so it can re-trigger
    setTimeout(() => {
      item.classList.remove('active');
    }, 800); // Match the animation duration
  });
});


// Booking Modal
const modal = document.getElementById('bookingModal');
const closeModal = document.getElementById('closeModal');
const placeNameEl = document.getElementById('placeName');
const durationText = document.getElementById('durationText');
const priceText = document.getElementById('priceText');
const bookNowBtn = document.getElementById('bookNowBtn');

// Add or update as many as you like
const packageDetails = {
  'Delhi': { duration: '3 Days / 2 Nights', price: '₹8,500' },
  'Agra': { duration: '2 Days / 1 Night', price: '₹6,000' },
  'Manali': { duration: '5 Days / 4 Nights', price: '₹15,000' },
  'Shimla': { duration: '4 Days / 3 Nights', price: '₹12,000' },
  'Jaipur': { duration: '3 Days / 2 Nights', price: '₹9,000' },
  'Gangtok': { duration: '5 Days / 4 Nights', price: '₹14,000' },
  'Pelling': { duration: '4 Days / 3 Nights', price: '₹13,000' },
  'West Bengal': { duration: '3 Days', price: '₹8,000' },
  'Darjeeling': { duration: '4 Days', price: '₹10,500' },
  'Arunachal Pradesh': { duration: '7 Days', price: '₹19,000' },
  'Goa': { duration: '3 Days', price: '₹11,000' },
  'Bangalore': { duration: '2 Days', price: '₹6,500' },
  'Mysore': { duration: '2 Days', price: '₹6,000' },
  'Kochi': { duration: '3 Days', price: '₹7,000' },
  'Pune': { duration: '2 Days', price: '₹6,200' },
  'Mumbai': { duration: '3 Days', price: '₹8,300' },
  'Andaman': { duration: '5 Days', price: '₹22,000' },
  'Kerala': { duration: '4 Days', price: '₹13,500' },
  'Munnar': { duration: '3 Days', price: '₹10,000' },
  'Ooty': { duration: '3 Days', price: '₹9,800' },
  'Tamil Nadu': { duration: '3 Days', price: '₹9,500' },
  'Ayodhya': { duration: '2 Days', price: '₹6,800' },
  'Tirupati': { duration: '2 Days', price: '₹7,200' }
};

// Add click event to all <li><a> inside mega menu
// document.querySelectorAll('.mega-menu li a').forEach(link => {
//   link.addEventListener('click', (e) => {
//     console.log(link.textContent.trim());
//     e.preventDefault();
//     const place = link.textContent.trim();
//     const details = packageDetails[place] || { duration: 'Coming Soon', price: 'TBA' };

//     // Fill modal content
//     placeNameEl.textContent = place;
//     durationText.textContent = details.duration;
//     priceText.textContent = details.price;

//     // WhatsApp Booking
//     const phone = '918098594364'; // Replace with your number
//     const message = `Hello! I am interested in the *${place}* package.\nDuration: ${details.duration}\nPrice: ${details.price}`;
//     bookNowBtn.onclick = () => window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');

//     // Show modal
//     modal.style.display = 'flex';
//   });
// });

// Close modal
closeModal.onclick = () => modal.style.display = 'none';







// Feedback Form Submission
document.querySelector(".feedback-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const q1 = document.getElementById("question1").value.trim();
  const q2 = document.getElementById("question2").value.trim();
  const q3 = document.getElementById("question3").value.trim();
  const additional = document.getElementById("feedback").value.trim();

  const whatsappMessage = `*Feedback Form Submission*:%0A
1. How was your experience with our service?%0A${q1}%0A%0A
2. What can we improve?%0A${q2}%0A%0A
3. Would you recommend us to others?%0A${q3}%0A%0A
Additional Comments:%0A${additional}`;

  const phoneNumber = "918098594364"; // Replace with your WhatsApp number

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
});








// Close modals when clicking outside of them
document.addEventListener("click", function (event) {
  const navLinks = document.getElementById("nav-links");
  const menuToggle = document.getElementById("menu-toggle");
  const bookingModal = document.getElementById("bookingModal");
  const enquiryModal = document.getElementById("enquiryModal");

  // 1. Close mobile nav menu if clicked outside nav or toggle
  if (
    navLinks.classList.contains("show") &&
    !navLinks.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    navLinks.classList.remove("show");
  }

  // 2. Close Booking Modal if click is outside modal content
  if (bookingModal && event.target === bookingModal) {
    bookingModal.style.display = "none";
  }

  // 3. Close Enquiry Modal if click is outside modal content
  if (enquiryModal && event.target === enquiryModal) {
    enquiryModal.style.display = "none";
  }
});
