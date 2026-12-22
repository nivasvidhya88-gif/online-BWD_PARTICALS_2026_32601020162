const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

const admissionForm = document.querySelector("#admissionForm");
admissionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!admissionForm.checkValidity()) {
    admissionForm.classList.add("was-validated");
    const firstInvalid = admissionForm.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const toastElement = document.querySelector("#formToast");
  const toast = bootstrap.Toast.getOrCreateInstance(toastElement);
  toast.show();
  admissionForm.reset();
  admissionForm.classList.remove("was-validated");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbarCollapse = document.querySelector("#navbarLinks");
    if (navbarCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

const calculateGrade = document.querySelector("#calculateGrade");
const gradeResult = document.querySelector("#gradeResult");

calculateGrade.addEventListener("click", () => {
  const attendance = Number(document.querySelector("#attendance").value);
  const marks = Number(document.querySelector("#marks").value);

  if (!Number.isFinite(attendance) || !Number.isFinite(marks) ||
      attendance < 0 || attendance > 100 || marks < 0 || marks > 100) {
    gradeResult.textContent = "Please enter valid attendance and marks.";
    gradeResult.style.color = "#b42318";
    return;
  }

  if (attendance >= 75 && marks >= 40) {
    gradeResult.textContent = `Eligible — attendance ${attendance}% and score ${marks}%.`;
    gradeResult.style.color = "#188d72";
  } else {
    gradeResult.textContent = "Not eligible. Eligibility requires 75% attendance and 40 marks.";
    gradeResult.style.color = "#b42318";
  }
});

const canvas = document.querySelector("#campusCanvas");
const context = canvas.getContext("2d");

function drawCampus() {
  const width = canvas.width;
  const height = canvas.height;

  context.clearRect(0, 0, width, height);
  context.fillStyle = "#eef4fb";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#dfeaf7";
  context.beginPath();
  context.arc(width - 70, 62, 96, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#1767d2";
  context.fillRect(150, 72, 220, 125);
  context.fillStyle = "#10213a";
  context.fillRect(176, 98, 168, 99);
  context.fillStyle = "#eef4fb";
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 5; column++) {
      context.fillRect(188 + column * 31, 112 + row * 26, 16, 14);
    }
  }

  context.fillStyle = "#ffb36b";
  context.beginPath();
  context.moveTo(128, 72);
  context.lineTo(260, 18);
  context.lineTo(392, 72);
  context.closePath();
  context.fill();

  context.fillStyle = "#10213a";
  context.fillRect(238, 164, 44, 33);

  context.fillStyle = "#188d72";
  context.beginPath();
  context.arc(85, 194, 28, 0, Math.PI * 2);
  context.arc(445, 194, 28, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#7756cc";
  context.fillRect(0, 197, width, 33);
  context.fillStyle = "#f7f9fc";
  context.font = "700 16px DM Sans";
  context.fillText("LEARN  •  BUILD  •  INNOVATE", 180, 219);
}

drawCampus();
