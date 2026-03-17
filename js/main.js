// Run JS after page load
document.addEventListener("DOMContentLoaded", () => {
    // -------------------------
    // Hamburger Menu
    // -------------------------
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }


    // -------------------------
    // Role Selection (Signup)
    // -------------------------
    const roleOptions = document.querySelectorAll('.role-option');
    const roleInput = document.getElementById('role');

    if (roleOptions.length > 0 && roleInput) {

        roleOptions.forEach(option => {
            option.addEventListener('click', () => {

                roleOptions.forEach(opt => opt.classList.remove('active'));

                option.classList.add('active');
                roleInput.value = option.dataset.role;

            });
        });

        const defaultRole = document.querySelector('[data-role="patient"]');
        if (defaultRole) defaultRole.classList.add('active');
    }


    // -------------------------
    // SIGNUP
    // -------------------------
    const signupForm = document.getElementById('signupForm');
    const signupBtn = document.getElementById('signupBtn');
    const signupLoader = document.getElementById('signupLoader');

    if (signupForm) {

        signupForm.addEventListener('submit', (e) => {

            e.preventDefault();

            // button hide
            signupBtn.style.display = "none";

            // loader show
            signupLoader.style.display = "block";

            setTimeout(() => {

                const fullName = document.getElementById('fullName').value.trim();
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                const role = document.getElementById('role').value;

                let users = JSON.parse(localStorage.getItem('users')) || [];

                const userExists = users.some(user => user.email === email);

                if (userExists) {
                    alert("User Already Exists");
                    // loader hide
                    signupLoader.style.display = "none";
                    // button show
                    signupBtn.style.display = "block";
                    return;
                }

                users.push({ fullName, email, password, role });

                localStorage.setItem('signupUsers', JSON.stringify(users));

                alert("Account Created Successfully");

                window.location.href = "login.html";

            }, 1500);

        });

    }

    // -------------------------
    // LOGIN
    // -------------------------
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const loginLoader = document.getElementById('loginLoader');

    if (loginForm) {

        loginForm.addEventListener('submit', (e) => {

            e.preventDefault();

            loginBtn.style.display = "none";
            loginLoader.style.display = "block";

            setTimeout(() => {

                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;

                let users = JSON.parse(localStorage.getItem('signupUsers')) || [];

                const user = users.find(
                    u => u.email === email && u.password === password
                );

                if (!user) {

                    alert("Email & Password Incorrect");

                    loginLoader.style.display = "none";
                    loginBtn.style.display = "block";

                    return;

                }

                localStorage.setItem('loggedInUser', JSON.stringify(user));

                alert("Login Successful");

                window.location.href = "addPatient.html";

            }, 1500);

        });
    }
});