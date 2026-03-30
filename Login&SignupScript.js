// Toggle between login and signup
function showSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
    clearMessages();
}

function showLogin() {
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
    clearMessages();
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

// Clear error/success messages
function clearMessages() {
    document.querySelectorAll('.error-message, .success-message').forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
    });
}

// Show error message
function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    errorEl.textContent = message;
    errorEl.classList.add('show');
}

// Show success message
function showSuccess(elementId, message) {
    const successEl = document.getElementById(elementId);
    successEl.textContent = message;
    successEl.classList.add('show');
}

// Signup form handler
document.getElementById('signupFormElement').addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessages();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupPasswordConfirm').value;

    // Validation
    if (password !== confirmPassword) {
        showError('signupError', 'Passwords do not match!');
        return;
    }

    if (password.length < 6) {
        showError('signupError', 'Password must be at least 6 characters long!');
        return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('numlUsers') || '{}');
    if (users[email]) {
        showError('signupError', 'An account with this email already exists!');
        return;
    }

    // Create user
    users[email] = {
        name: name,
        email: email,
        password: password, // In production, this should be hashed
        createdAt: new Date().toISOString()
    };

    localStorage.setItem('numlUsers', JSON.stringify(users));

    showSuccess('signupSuccess', 'Account created successfully! Redirecting to login...');

    // Clear form
    document.getElementById('signupFormElement').reset();

    // Redirect to login after 2 seconds
    setTimeout(() => {
        showLogin();
        showSuccess('loginError', 'Account created! Please sign in.');
        document.getElementById('loginError').style.background = '#d1fae5';
        document.getElementById('loginError').style.color = '#2d7a4f';
    }, 2000);
});

// Login form handler
document.getElementById('loginFormElement').addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessages();

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Get users
    const users = JSON.parse(localStorage.getItem('numlUsers') || '{}');

    // Validate credentials
    if (!users[email]) {
        showError('loginError', 'No account found with this email!');
        return;
    }

    if (users[email].password !== password) {
        showError('loginError', 'Incorrect password!');
        return;
    }

    // Set current user
    const currentUser = {
        name: users[email].name,
        email: email,
        loggedInAt: new Date().toISOString()
    };

    localStorage.setItem('numlCurrentUser', JSON.stringify(currentUser));

    if (rememberMe) {
        localStorage.setItem('numlRememberMe', 'true');
    }

    // Redirect to attendance tracker
    window.location.href = 'index.html';
});

// Check if user is already logged in
window.addEventListener('load', function () {
    const currentUser = localStorage.getItem('numlCurrentUser');
    if (currentUser) {
        window.location.href = 'index.html';
    }
});