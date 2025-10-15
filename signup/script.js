"use strict";
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        signup();
    }
});
let allUsers = [];
// Fix 1: Use getItem() instead of direct property access
if (localStorage.getItem('users')) {
    const userString = localStorage.getItem('users');
    if (userString) {
        try {
            let retrieved = JSON.parse(userString);
            console.log(retrieved);
            allUsers = retrieved;
        }
        catch (error) {
            console.error('Error parsing stored users:', error);
            allUsers = [];
        }
    }
}
else {
    allUsers = [];
}
const signup = () => {
    var _a, _b, _c, _d;
    let firstName = (_a = document.getElementById('firstname')) === null || _a === void 0 ? void 0 : _a.value;
    let lastName = (_b = document.getElementById('lastname')) === null || _b === void 0 ? void 0 : _b.value;
    let email = (_c = document.getElementById('email')) === null || _c === void 0 ? void 0 : _c.value;
    let password = (_d = document.getElementById('password')) === null || _d === void 0 ? void 0 : _d.value;
    let users = {
        firstName,
        lastName,
        email,
        password
    };
    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    // Fix 2: Use && (AND) instead of || (OR) for validation
    if (firstName && lastName && email && password) {
        if (firstName !== '' && lastName !== '' && email !== '' && password !== '') {
            let pTest = passwordRegex.test(password);
            const found = allUsers.find(person => person.email === email);
            if (found) {
                alert('User already exists');
            }
            else {
                // Fix 3: Handle password validation failure
                if (pTest) {
                    allUsers.push(users);
                    console.log(allUsers);
                    // Fix 4: Use setItem() method and proper error handling
                    try {
                        localStorage.setItem('users', JSON.stringify(allUsers));
                        alert('User registered successfully!');
                        // Fix 5: Redirect to HTML page, not JS file
                        window.location.href = '../signin/index.html'; // or signin.html
                    }
                    catch (error) {
                        console.error('Error saving to localStorage:', error);
                        alert('Error saving user data');
                    }
                }
                else {
                    alert('Password must be at least 8 characters long and contain both letters and numbers');
                }
            }
        }
        else {
            alert('Please fill in all fields');
        }
    }
    else {
        alert('Please fill in all fields');
    }
};
