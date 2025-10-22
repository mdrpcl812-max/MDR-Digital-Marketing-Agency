// Admin Panel JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Login Form Handling
  const loginForm = document.getElementById('login-form');
  const loginContainer = document.getElementById('login-container');
  const adminDashboard = document.getElementById('admin-dashboard');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      
      // Simple validation - in a real app, this would be a server request
      if (username === 'admin' && password === 'password') {
        // Store login state in session storage
        sessionStorage.setItem('adminLoggedIn', 'true');
        
        // Show dashboard
        loginContainer.style.display = 'none';
        adminDashboard.style.display = 'flex';
      } else {
        alert('Invalid username or password. Try admin/password');
      }
    });
  }
  
  // Check if user is already logged in
  if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    if (loginContainer && adminDashboard) {
      loginContainer.style.display = 'none';
      adminDashboard.style.display = 'flex';
    }
  }
  
  // Logout functionality
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Clear login state
      sessionStorage.removeItem('adminLoggedIn');
      
      // Show login form
      loginContainer.style.display = 'flex';
      adminDashboard.style.display = 'none';
    });
  }
  
  // Toggle Sidebar
  const toggleSidebarBtn = document.getElementById('toggle-sidebar');
  const adminSidebar = document.querySelector('.admin-sidebar');
  const adminContent = document.querySelector('.admin-content');
  
  if (toggleSidebarBtn && adminSidebar && adminContent) {
    toggleSidebarBtn.addEventListener('click', function() {
      adminSidebar.classList.toggle('active');
      
      // If sidebar is hidden, remove margin from content
      if (window.innerWidth > 992) {
        if (adminSidebar.classList.contains('active')) {
          adminContent.style.marginLeft = '0';
        } else {
          adminContent.style.marginLeft = 'var(--admin-sidebar-width)';
        }
      }
    });
  }
  
  // Navigation between sections
  const navLinks = document.querySelectorAll('.admin-nav a');
  const sections = document.querySelectorAll('.admin-section');
  
  if (navLinks.length && sections.length) {
    navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get the target section id from the href
        const targetId = this.getAttribute('href').substring(1);
        
        // Hide all sections and remove active class from nav items
        sections.forEach(section => section.classList.remove('active'));
        navLinks.forEach(navLink => navLink.parentElement.classList.remove('active'));
        
        // Show the target section and add active class to nav item
        document.getElementById(targetId).classList.add('active');
        this.parentElement.classList.add('active');
      });
    });
  }
  
  // Table row actions
  const viewBtns = document.querySelectorAll('.view-btn');
  const editBtns = document.querySelectorAll('.edit-btn');
  const deleteBtns = document.querySelectorAll('.delete-btn');
  const replyBtns = document.querySelectorAll('.reply-btn');
  
  // View button functionality
  if (viewBtns.length) {
    viewBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const row = this.closest('tr');
        if (row) {
          const name = row.cells[0].textContent;
          alert(`Viewing details for: ${name}`);
        } else {
          const card = this.closest('.portfolio-card');
          if (card) {
            const name = card.querySelector('h3').textContent;
            alert(`Viewing details for: ${name}`);
          }
        }
      });
    });
  }
  
  // Edit button functionality
  if (editBtns.length) {
    editBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const row = this.closest('tr');
        if (row) {
          const name = row.cells[0].textContent;
          alert(`Editing: ${name}`);
        } else {
          const card = this.closest('.portfolio-card');
          if (card) {
            const name = card.querySelector('h3').textContent;
            alert(`Editing: ${name}`);
          }
        }
      });
    });
  }
  
  // Delete button functionality
  if (deleteBtns.length) {
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const row = this.closest('tr');
        if (row) {
          const name = row.cells[0].textContent;
          if (confirm(`Are you sure you want to delete: ${name}?`)) {
            row.remove();
          }
        } else {
          const card = this.closest('.portfolio-card');
          if (card) {
            const name = card.querySelector('h3').textContent;
            if (confirm(`Are you sure you want to delete: ${name}?`)) {
              card.remove();
            }
          }
        }
      });
    });
  }
  
  // Reply button functionality
  if (replyBtns.length) {
    replyBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const row = this.closest('tr');
        if (row) {
          const name = row.cells[0].textContent;
          const email = row.cells[1].textContent;
          alert(`Replying to: ${name} (${email})`);
        }
      });
    });
  }
  
  // Form submission handlers
  const forms = document.querySelectorAll('form');
  if (forms.length) {
    forms.forEach(form => {
      if (form.id !== 'login-form') { // Skip login form as it's handled separately
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          alert('Changes saved successfully!');
        });
      }
    });
  }
  
  // Initialize the first section as active if none is active
  if (sections.length && !document.querySelector('.admin-section.active')) {
    sections[0].classList.add('active');
    if (navLinks.length) {
      navLinks[0].parentElement.classList.add('active');
    }
  }
});