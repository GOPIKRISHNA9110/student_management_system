const API_URL = "http://localhost:8080/students";

async function addStudent() {

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    if (!name || !age || !course) {
        alert("Please fill all fields");
        return;
    }

    const student = {
        name: name,
        age: Number(age),
        course: course
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            throw new Error("Failed to add student");
        }

        alert("Student added successfully!");

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
        document.getElementById("course").value = "";

        getStudents();

    } catch (error) {
        console.error(error);
        alert("Cannot connect to Spring Boot");
    }
}


async function getStudents() {

    try {
        const response = await fetch(API_URL);
        const students = await response.json();

        const studentsDiv = document.getElementById("students");

        studentsDiv.innerHTML = "";

        students.forEach(student => {

            const div = document.createElement("div");

            div.className = "student";

            div.innerHTML = `
                <strong>Name:</strong> ${student.name}<br>
                <strong>Age:</strong> ${student.age}<br>
                <strong>Course:</strong> ${student.course}
            `;

            studentsDiv.appendChild(div);
        });

    } catch (error) {
        console.error(error);
    }
}


getStudents();