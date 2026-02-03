const calculateBtn = document.getElementById("calculateBtn");
const message = document.getElementById("message");

calculateBtn.addEventListener("click", function () {

  const name = document.getElementById("studentName").value.trim();
  const mathValue = document.getElementById("math").value;
  const jsValue = document.getElementById("js").value;
  const englishValue = document.getElementById("english").value;
  const networkingValue = document.getElementById("networking").value;

  //  Name empty
  if (name === "") {
    message.textContent = "❌ Please write your name";
    message.style.color = "red";
    return;
  }

  //  Name check
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameRegex.test(name)) {
    message.textContent = "❌ Name must be letters only";
    message.style.color = "red";
    return;
  }

  //  Marks empty check
  if (mathValue === "" || jsValue === "" || englishValue === ""  || networkingValue === "") {
    message.textContent = "❌ Please write all your marks";
    message.style.color = "red";
    return;
  }

  const math = Number(mathValue);
  const js = Number(jsValue);
  const english = Number(englishValue);
  const networking = Number(networkingValue);

  //  Marks range
  if (
    math < 0 || math > 100 ||
    js < 0 || js > 100 ||
    english < 0 || english > 100 ||
    networking < 0 || networking > 100
  ) {
    message.textContent = "❌ Marks must be between 0 and 100";
    message.style.color = "red";
    return;
  }

  //  Array 
  const subjects = [
    { name: "Math", mark: math },
    { name: "JavaScript", mark: js },
    { name: "English", mark: english },
    { name: "Networking", mark: networking }
  ];

  let total = 0;
  for (let subject of subjects) {
    total += subject.mark;
  }

  const average = total / subjects.length;

      let grade = "";
      let status = "";

      if (average >= 90) {
        grade = "A";
        status = "Pass";
      } else if (average >= 80) {
        grade = "B";
        status = "Pass";
      } else if (average >= 70) {
        grade = "C";
        status = "Pass";
      } else if (average >= 60) {
        grade = "D";
        status = "Pass";
      } else {
        grade = "F";
        status = "Fail";
      }

  //  DOM update
  document.getElementById("nameResult").textContent = name;
  document.getElementById("totalResult").textContent = total;
  document.getElementById("averageResult").textContent = average.toFixed(2);

  const gradeResult = document.getElementById("gradeResult");
   gradeResult.textContent = grade;
  const statusResult = document.getElementById("statusResult")
  statusResult.textContent = status;


  //  Fail 
  if (grade === "F" && status === "Fail") {
    gradeResult.style.color = "red";
    statusResult.style.color = "red";
  } else {
    gradeResult.style.color = "black";
    statusResult.style.color = "black";
  }

  //  Success
  message.textContent = "✅ Result calculated successfully";
  message.style.color = "green";
});