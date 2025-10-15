document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
        signup();
    }
})

interface User {
    firstName: string,
    lastName: string,
    email: string,
    password: string
}

let allUsers: User[] = []

// Fix 1: Use getItem() instead of direct property access
if (localStorage.getItem('users')) {
    const userString = localStorage.getItem('users');
    if (userString) {
        try {
            let retrieved = JSON.parse(userString);
            console.log(retrieved);
            allUsers = retrieved;
        } catch (error) {
            console.error('Error parsing stored users:', error);
            allUsers = [];
        }
    }
} else {
    allUsers = [];
}

const signup = () => {
    let firstName = (document.getElementById('firstname') as HTMLInputElement)?.value;
    let lastName = (document.getElementById('lastname') as HTMLInputElement)?.value;
    let email = (document.getElementById('email') as HTMLInputElement)?.value;
    let password = (document.getElementById('password') as HTMLInputElement)?.value;

    let users: User = {
        firstName,
        lastName,
        email,
        password
    }
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;

    // Fix 2: Use && (AND) instead of || (OR) for validation
    if (firstName && lastName && email && password) {
        if (firstName !== '' && lastName !== '' && email !== '' && password !== '') {
            let pTest = passwordRegex.test(password);
            const found = allUsers.find(person => person.email === email);
            
            if (found) {
                alert('User already exists');
            } else {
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
                    } catch (error) {
                        console.error('Error saving to localStorage:', error);
                        alert('Error saving user data');
                    }
                } else {
                    alert('Password must be at least 8 characters long and contain both letters and numbers');
                }
            }
        } else {
            alert('Please fill in all fields');
        }
    } else {
        alert('Please fill in all fields');
    }
}