if (localStorage.getItem("login") !== "true") {
  window.location.href = "login.html";
}

const API_URL = "http://localhost:3000/students";

const nameInput = document.getElementById("name");
const gradeInput = document.getElementById("grade");
const tableBody = document.getElementById("table-body");

// تحميل الطلبة أول ما الصفحة تفتح
window.onload = fetchStudents;

async function fetchStudents() {
  const res = await fetch(API_URL);
  const students = await res.json();

  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.grade}</td>
        <td>
          <button onclick="deleteStudent('${student._id}')">❌</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// إضافة طالب
async function addStudent() {
  const name = nameInput.value;
  const grade = gradeInput.value;

  if (!name || !grade) {
    alert("من فضلك املا كل البيانات");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, grade }),
  });

  nameInput.value = "";
  gradeInput.value = "";

  fetchStudents();
}

// حذف طالب
async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchStudents();
}
