// NAVBAR SCRIPT
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

//Close menu when a link is clicked
const links = document.querySelectorAll('.nav-links a');

if (links.length > 0 && navLinks) {
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Change header background on scroll
const header = document.querySelector('#header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}


// DASHBOARD SCRIPT

// GET STUDENTS FROM STORAGE
function getStudents() {
  return JSON.parse(localStorage.getItem("students")) || [];
}

// SAVE STUDENTS
function saveStudents(students) {
  localStorage.setItem("students", JSON.stringify(students));
}

// ADD STUDENT
const form = document.getElementById("Contact-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const student = {
      id: Date.now(),
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      course: document.getElementById("course").value
    };

    const students = getStudents();
    students.push(student);
    saveStudents(students);

    alert("Student Registered!");
    form.reset();
  });
}

// DISPLAY STUDENTS
const table = document.getElementById("studentTable");

if (table) {
  function displayStudents() {
    const students = getStudents();


    table.innerHTML = "";

    students.forEach((student) => {
      table.innerHTML += `
        <tr>
          <td>${student.name}</td>
          <td>${student.email}</td>
          <td>${student.phone}</td>
          <td>${student.course}</td>
          <td>
            <button onclick="editStudent(${student.id})">Edit</button>
            <button onclick="deleteStudent(${student.id})">Delete</button>
          </td>
        </tr>
      `;
    });
  }

  displayStudents();
}

// DELETE
function deleteStudent(id) {
  let students = getStudents();
  students = students.filter(s => s.id !== id);
  saveStudents(students);
  location.reload();
}

// EDIT
function editStudent(id) {
  let students = getStudents();
  const student = students.find(s => s.id === id);

  const newName = prompt("Edit Name", student.name);
  const newEmail = prompt("Edit Email", student.email);
  const newPhone = prompt("Edit Phone", student.phone);
  const newCourse = prompt("Edit Course", student.course);

  if (newName && newEmail) {
    student.name = newName;
    student.email = newEmail;
    student.phone = newPhone;
    student.course = newCourse;

    saveStudents(students);
    location.reload();
  }
}

// login js
const loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username =
      document.getElementById("username").value;

    const password =
      document.getElementById("password").value;

    if (
      username === "csmtadmin" &&
      password === "csmt@2026"
    ) {

      localStorage.setItem(
        "isAdmin",
        "true"
      );

      window.location.href =
        "dashboard.html";

    } else {

      alert(
        "Invalid username or password"
      );

    }

  });

}

function logout() {

  localStorage.removeItem("isAdmin");

  window.location.href =
    "login.html";

}