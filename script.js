function submitExam() {
    const name = document.getElementById("name").value;
    const score = Number(q1.value) + Number(q2.value);
  
    if (score >= 60) {
      window.location.href = "certificate.html?name=" + name;
    } else {
      alert("You did not pass. Please try again.");
    }
  }
  function submitContactForm(event) {
    event.preventDefault();
  
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
  
    if (name && email && message) {
      document.getElementById("successMsg").style.display = "block";
  
      // Clear form
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";
    }
  }
  let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[currentSlide].classList.add("active");

  currentSlide = (currentSlide + 1) % slides.length;
}

// Change image every 3 seconds
setInterval(showSlides, 3000);
function submitRegistration(event) {
    event.preventDefault(); // prevent page reload
  
    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const course = document.getElementById("course").value;
  
    if (fullName && email && phone && course) {
      // Show success message
      document.getElementById("successMsg").style.display = "block";
  
      // Clear form
      document.getElementById("registrationForm").reset();
    }
  }
  function submitLogin(event) {
    event.preventDefault();
  
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
  
    // DEMO credentials
    const demoEmail = "student@ibar.com";
    const demoPassword = "123456";
  
    if (email === demoEmail && password === demoPassword) {
      document.getElementById("loginMsg").style.display = "block";
      setTimeout(() => {
        // Redirect to student dashboard (placeholder)
        window.location.href = "student-dashboard.html";
      }, 2000);
    } else {
      alert("❌ Invalid email or password. Please try again.");
    }
  }
  function logout() {
    window.location.href = "login.html";
  }
  