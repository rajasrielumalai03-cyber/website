// User storage (in production, use a proper database)
let users = JSON.parse(localStorage.getItem('users')) || [
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    password: 'password',
    role: 'management',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    username: 'user1',
    email: 'user1@example.com',
    password: 'password',
    role: 'user',
    createdAt: new Date().toISOString()
  }
];

// Initialize default users if not exists
if (!localStorage.getItem('users')) {
  localStorage.setItem('users', JSON.stringify(users));
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!username || !password) {
    alert('Please enter both username and password');
    return;
  }

  // Find user in storage
  const user = users.find(u => u.username === username && u.password === password && u.role === role);
  
  if (user) {
    // Store current user session
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (role === "management") {
      window.location.href = "management.html";
    } else {
      window.location.href = "user.html";
    }
  } else {
    alert('Invalid credentials or role. Please try again.');
  }
}

function registerUser() {
  const username = document.getElementById("regUsername").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("regConfirmPassword").value;
  const role = document.getElementById("regRole").value;

  // Validation
  if (!username || !email || !password || !confirmPassword || !role) {
    alert('Please fill in all fields');
    return;
  }

  if (password !== confirmPassword) {
    alert('Passwords do not match');
    return;
  }

  if (password.length < 6) {
    alert('Password must be at least 6 characters long');
    return;
  }

  // Check if user already exists
  if (users.find(u => u.username === username)) {
    alert('Username already exists');
    return;
  }

  if (users.find(u => u.email === email)) {
    alert('Email already registered');
    return;
  }

  // Create new user
  const newUser = {
    id: users.length + 1,
    username,
    email,
    password,
    role,
    createdAt: new Date().toISOString()
  };

  // Save user
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  alert('Registration successful! Please login.');
  window.location.href = 'index.html';
}

function register() {
  window.location.href = "registeration.html";
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

function checkAuth() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) {
    window.location.href = 'index.html';
    return null;
  }
  return currentUser;
}

function viewProduct(productName) {
  document.getElementById("productDetails").innerHTML =
    `<h4>${productName} Details</h4><p>Description of ${productName}...</p>`;
  document.getElementById("orderBtn").style.display = "block";
}

function placeOrder() {
  const currentUser = checkAuth();
  if (!currentUser) return;
  
  alert(`Order placed successfully by ${currentUser.username}!`);
}

function addProduct() {
  const currentUser = checkAuth();
  if (!currentUser) return;
  
  const productName = prompt('Enter product name:');
  const productDescription = prompt('Enter product description:');
  const productPrice = prompt('Enter product price:');

  if (productName && productDescription && productPrice) {
    alert(`Product "${productName}" added successfully with price $${productPrice}!`);
  }
}

function editProduct() {
  const currentUser = checkAuth();
  if (!currentUser) return;
  
  alert('Edit Product functionality - select a product to edit');
}

function deleteProduct() {
  const currentUser = checkAuth();
  if (!currentUser) return;
  
  alert('Delete Product functionality - select a product to delete');
}

function viewOrders() {
  const currentUser = checkAuth();
  if (!currentUser) return;
  
  alert('Viewing all orders...');
}
