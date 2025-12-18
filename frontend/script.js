const API_URL = "http://localhost:3000";

// تحميل الطلاب أول ما الصفحة تفتح
async function loadStudents() {
  try {
    const res = await fetch(`${API_URL}/students`);
    const students = await res.json();

    const table = document.getElementById("studentsTable");
    table.innerHTML = "";

    if (students.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="4">لا يوجد طلاب</td>
        </tr>
      `;
      return;
    }

    students.forEach((student) => {
      table.innerHTML += `
        <tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.grade}</td>
          <td>
            <button
              class="btn btn-danger btn-sm"
              onclick="deleteStudent(${student.id})"
            >
              حذف
            </button>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("خطأ في تحميل الطلاب", err);
  }
}

// إضافة طالب
async function addStudent() {
  const name = document.getElementById("name").value.trim();
  const grade = document.getElementById("grade").value.trim();

  if (!name || !grade) {
    alert("من فضلك أدخل اسم الطالب والدرجة");
    return;
  }

  try {
    await fetch(`${API_URL}/students`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        grade: Number(grade),
      }),
    });

    // تفريغ الحقول
    document.getElementById("name").value = "";
    document.getElementById("grade").value = "";

    // إعادة تحميل الجدول
    loadStudents();
  } catch (err) {
    console.error("خطأ في إضافة الطالب", err);
  }
}

// حذف طالب
async function deleteStudent(id) {
  if (!confirm("هل أنت متأكد من حذف الطالب؟")) return;

  try {
    await fetch(`${API_URL}/students/${id}`, {
      method: "DELETE",
    });

    loadStudents();
  } catch (err) {
    console.error("خطأ في حذف الطالب", err);
  }
}

// تشغيل أولي
loadStudents();
