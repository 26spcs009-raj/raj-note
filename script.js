
const textArea = document.getElementById("textArea");
const fileInput = document.getElementById("fileInput");

function updateCount() {
  const text = textArea.value;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  document.getElementById("wordCount").textContent =
    "Words: " + words;

  document.getElementById("charCount").textContent =
    "Characters: " + text.length;

  localStorage.setItem("myNotepadText", text);
}

textArea.addEventListener("input", updateCount);

function newFile() {
  if (textArea.value && !confirm("Create a new document?")) return;
  textArea.value = "";
  updateCount();
  document.getElementById("status").textContent = "New document";
}

function openFile() {
  fileInput.click();
}

fileInput.addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function () {
    textArea.value = reader.result;
    updateCount();
    document.getElementById("status").textContent = "File opened";
  };

  reader.readAsText(file);
  this.value = "";
});

function saveFile() {
  const blob = new Blob([textArea.value], {
    type: "text/plain;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-document.txt";
  link.click();

  URL.revokeObjectURL(url);

  document.getElementById("status").textContent = "File downloaded";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Restore previously saved text
textArea.value = localStorage.getItem("myNotepadText") || "";
updateCount();
