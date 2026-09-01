let currentRole = "student";

// ROLE SWITCHER FUNCTION
function switchRole(role) {
  currentRole = role;
  
  const studentTab = document.getElementById("studentTab");
  const employeeTab = document.getElementById("employeeTab");
  const studentFields = document.getElementById("studentFields");
  const employeeFields = document.getElementById("employeeFields");
  const formRoleTitle = document.getElementById("formRoleTitle");
  const regEmail = document.getElementById("regEmail");

  // Clear previous error messages when switching
  clearErrors();

  if (role === "student") {
    studentTab.classList.add("active");
    employeeTab.classList.remove("active");
    studentFields.style.display = "block";
    employeeFields.style.display = "none";
    formRoleTitle.textContent = "Student Registration";
    regEmail.placeholder = "username@students.nu-fairview.edu.ph";
  } else {
    employeeTab.classList.add("active");
    studentTab.classList.remove("active");
    employeeFields.style.display = "block";
    studentFields.style.display = "none";
    formRoleTitle.textContent = "Employee / Staff Registration";
    regEmail.placeholder = "username@nu-fairview.edu.ph";
  }
}

// REAL-TIME FORMATTING & RESTRICTION FOR STUDENT ID
const studentIdInput = document.getElementById("studentId");

if (studentIdInput) {
  studentIdInput.addEventListener("input", function (e) {
    // 1. Kukunin lang ang mga NUMERO (tatanggalin ang anumang letra o simbolo)
    let rawValue = this.value.replace(/\D/g, "");

    // 2. Maximum na 10 digits lang ang tatanggapin (4 digits year + 6 digits ID)
    if (rawValue.length > 10) {
      rawValue = rawValue.substring(0, 10);
    }

    // 3. Lalagyan ng automatic hyphen (-) pagkatapos ng unang 4 digits
    if (rawValue.length > 4) {
      this.value = rawValue.substring(0, 4) + "-" + rawValue.substring(4);
    } else {
      this.value = rawValue;
    }
  });
}

// FORM SUBMISSION & VALIDATION
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  clearErrors();

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("regConfirmPassword").value;

  let isValid = true;

  // Validate Name
  if (name === "") {
    document.getElementById("regNameError").textContent = "Full name is required.";
    isValid = false;
  }

  // Validate Role-Specific Fields
  if (currentRole === "student") {
    const studentId = document.getElementById("studentId").value.trim();
    const studentCourse = document.getElementById("studentCourse").value.trim();

    // Pattern: 4 digits, dash, at 6 digits (halimbawa: 2022-123456)
    const studentIdPattern = /^\d{4}-\d{6}$/;

    if (studentId === "") {
      document.getElementById("studentIdError").textContent = "Student ID is required.";
      isValid = false;
    } else if (!studentIdPattern.test(studentId)) {
      document.getElementById("studentIdError").textContent = "Please enter a complete 10-digit Student ID (e.g., 2022-123456).";
      isValid = false;
    }

    if (studentCourse === "") {
      document.getElementById("studentCourseError").textContent = "Course & Year is required.";
      isValid = false;
    }
  } else {
    const employeeId = document.getElementById("employeeId").value.trim();
    const employeeDept = document.getElementById("employeeDept").value.trim();

    if (employeeId === "") {
      document.getElementById("employeeIdError").textContent = "Employee ID is required.";
      isValid = false;
    }
    if (employeeDept === "") {
      document.getElementById("employeeDeptError").textContent = "Department is required.";
      isValid = false;
    }
  }

  // Validate Email
  if (email === "") {
    document.getElementById("regEmailError").textContent = "Email address is required.";
    isValid = false;
  }

  // Validate Password
  if (password === "") {
    document.getElementById("regPasswordError").textContent = "Password is required.";
    isValid = false;
  }

  // Validate Confirm Password
  if (confirmPassword === "") {
    document.getElementById("regConfirmPasswordError").textContent = "Please confirm your password.";
    isValid = false;
  } else if (password !== "" && password !== confirmPassword) {
    document.getElementById("regConfirmPasswordError").textContent = "Passwords do not match.";
    isValid = false;
  }

  // If valid, simulate submission
  if (isValid) {
    alert(`Registration Successful as ${currentRole.toUpperCase()}! Redirecting to login...`);
    window.location.href = "../login/login.html";
  }
});

// HELPER FUNCTION TO CLEAR ERRORS
function clearErrors() {
  const errorElements = document.querySelectorAll(".error");
  errorElements.forEach((el) => (el.textContent = ""));
  document.getElementById("regMessage").textContent = "";
}

// PASSWORD TOGGLE EYE FUNCTION
function setupToggle(iconId, inputId) {
  const icon = document.getElementById(iconId);
  const input = document.getElementById(inputId);

  if (icon && input) {
    icon.addEventListener("click", function () {
      if (input.type === "password") {
        input.type = "text";
        this.classList.replace("fa-eye", "fa-eye-slash");
      } else {
        input.type = "password";
        this.classList.replace("fa-eye-slash", "fa-eye");
      }
    });
  }
}

setupToggle("togglePassword", "regPassword");
setupToggle("toggleConfirmPassword", "regConfirmPassword");