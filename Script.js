JavaScript

let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let id = document.getElementById("studentId").value;
    let department = document.getElementById("department").value;

    if (name === "" || id === "" || department === "") {
        alert("Please fill all fields!");
        return;
    }

    students.push({ name, id, department });

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("department").value = "";
}

function displayStudents() {
    let table = document.getElementById("studentList");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>${student.department}</td>
                <td>
                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

