let students = JSON.parse(localStorage.getItem("students")) || [];
const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#studentTable tbody");
let editIndex = null;

function displayData() {
  tableBody.innerHTML = "";
  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${student.city}</td>
        <td>
          <button class="edit-btn" onclick="editData(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteData(${index})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// CREATE / UPDATE
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value,
    course: document.getElementById("course").value,
    city: document.getElementById("city").value,
  };

  if (editIndex === null) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = null;
    document.getElementById("saveBtn").textContent = "Add Student";
  }

  localStorage.setItem("students", JSON.stringify(students));
  form.reset();
  displayData();
});

// READ
displayData();

// UPDATE
function editData(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("email").value = student.email;
  document.getElementById("age").value = student.age;
  document.getElementById("course").value = student.course;
  document.getElementById("city").value = student.city;
  editIndex = index;
  document.getElementById("saveBtn").textContent = "Update Student";
}

// DELETE
function deleteData(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayData();
}
