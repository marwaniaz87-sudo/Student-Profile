
const student = {
    name: "Marwa Niaz",
    course: "Software Engineering",
    semester: 3
};
const { name, course } = student;
const generateProfile = () => {
 const message = `Hello! My name is ${name}.
I am studying ${course}.
I am currently in semester ${student.semester}.
Best wishes for studies`;
    return message;
};
document.getElementById("profileMessage").textContent = generateProfile();
