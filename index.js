const tableInput = document.getElementById("table");
const tableLength = document.getElementById("tableLength");
const displayTableDiv = document.getElementById("displaytable");
const downloadBtn = document.getElementById("downloadBtn");
const toggleModeBtn = document.getElementById("toggleMode");
const generateBtn = document.getElementById("generateBtn");

// ===== Generate Table Function =====
function tableGenerator() {
  const value = tableInput.value.trim();
  const length = parseInt(tableLength.value);

  if (value === "" || isNaN(value)) {
    alert("⚠️ Please enter a valid number!");
    return;
  }

  let tableHTML = "";
  for (let i = 1; i <= length; i++) {
    tableHTML += `${value} × ${i} = ${value * i}<br>`;
  }

  displayTableDiv.innerHTML = tableHTML;

  // Show download button after table is generated
  downloadBtn.style.display = "inline-block";
}

// ===== Download Function =====
function downloadTable() {
  const tableContent = displayTableDiv.innerText;
  const number = tableInput.value.trim();
  const fileName = number ? `table-${number}.txt` : "table.txt";

  const blob = new Blob([tableContent], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  link.click();

  URL.revokeObjectURL(link.href);
}

// ===== Dark Mode Toggle =====
toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// ===== Event Listeners =====
generateBtn.addEventListener("click", tableGenerator);
downloadBtn.addEventListener("click", downloadTable);
