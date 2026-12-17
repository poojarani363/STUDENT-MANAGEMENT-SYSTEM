
const form = document.querySelector("#student-form");
const idInput = document.querySelector("#student-id");
const nameInput = document.querySelector("#student-name");
const classInput = document.querySelector("#student-class");
const marksInput = document.querySelector("#student-marks");
const list = document.querySelector("#student-list");
const search = document.querySelector("#search");
const emptyMessage = document.querySelector("#empty-message");
const formTitle = document.querySelector("#form-title");
const saveButton = document.querySelector("#save-button");
const cancelButton = document.querySelector("#cancel-button");

let students = [];
let editingId = null;

try {
  students = JSON.parse(localStorage.getItem("students") || "[]");
} catch {
  students = [];
}

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function renderStudents() {
  list.replaceChildren();
  const query = search.value.trim().toLowerCase();

  const visibleStudents = students.filter(student =>
    [student.id, student.name, student.className]
      .some(value => value.toLowerCase().includes(query))
  );

  emptyMessage.hidden = visibleStudents.length > 0;
  emptyMessage.textContent = students.length
    ? "No matching students found."
    : "No students added yet.";

  visibleStudents.forEach(student => {
    const row = document.createElement("tr");

    [student.id, student.name, student.className, student.marks]
      .forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

    const actions = document.createElement("td");
    actions.className = "actions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEditing(student.id));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.addEventListener("click", () => deleteStudent(student.id));

    actions.append(editButton, deleteButton);
    row.appendChild(actions);
    list.appendChild(row);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const student = {
    id: idInput.value.trim(),
    name: nameInput.value.trim(),
    className: classInput.value.trim(),
    marks: Number(marksInput.value)
  };

  if (!student.id || !student.name || !student.className) {
    alert("Please fill in every field.");
    return;
  }

  if (student.marks < 0 || student.marks > 100) {
    alert("Marks must be between 0 and 100.");
    return;
  }

  const duplicate = students.some(item =>
    item.id.toLowerCase() === student.id.toLowerCase() &&
    item.id !== editingId
  );

  if (duplicate) {
    alert("That student ID is already in use.");
    return;
  }

  if (editingId) {
    students = students.map(item => item.id === editingId ? student : item);
  } else {
    students.push(student);
  }

  saveStudents();
  renderStudents();
  resetForm();
});

function startEditing(id) {
  const student = students.find(item => item.id === id);
  if (!student) return;

  editingId = id;
  idInput.value = student.id;
  idInput.disabled = true;
  nameInput.value = student.name;
  classInput.value = student.className;
  marksInput.value = student.marks;
  formTitle.textContent = "Edit student";
  saveButton.textContent = "Save changes";
  cancelButton.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(id) {
  if (!confirm("Delete this student record?")) return;
  students = students.filter(student => student.id !== id);
  saveStudents();
  renderStudents();
  if (editingId === id) resetForm();
}

function resetForm() {
  form.reset();
  editingId = null;
  idInput.disabled = false;
  formTitle.textContent = "Add a student";
  saveButton.textContent = "Add student";
  cancelButton.hidden = true;
}

cancelButton.addEventListener("click", resetForm);
search.addEventListener("input", renderStudents);
renderStudents();
