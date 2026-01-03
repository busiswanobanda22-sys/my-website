function submitAdminLogin(event) {
    event.preventDefault();
  
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;
  
    // DEMO admin credentials
    const demoEmail = "admin@ibar.com";
    const demoPassword = "admin123";
  
    if(email === demoEmail && password === demoPassword) {
      document.getElementById("adminLoginMsg").style.display = "block";
      setTimeout(() => {
        window.location.href = "admin-dashboard.html";
      }, 2000);
    } else {
      alert("❌ Invalid admin credentials!");
    }
  }
  