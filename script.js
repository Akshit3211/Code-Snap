const codeInput = document.getElementById("codeInput");
const codeOutput = document.getElementById("codeOutput");

codeInput.addEventListener("input", () => {
codeOutput.textContent = codeInput.value;  // update text
  Prism.highlightElement(codeOutput);        // apply highlighting
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

const fontSizeControl = document.getElementById("fontSize");

fontSizeControl.addEventListener("input", () => {
  codeOutput.style.fontSize = fontSizeControl.value + "px";
});

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {
  const preview = document.getElementById("preview");

  html2canvas(preview).then(canvas => {
    let link = document.createElement("a");
    link.download = "code-snippet.png";               // file name
    link.href = canvas.toDataURL("image/png");   // convert to PNG
    link.click();                                                  // auto-download
  });
});


const languageSelect = document.getElementById("languageSelect");

languageSelect.addEventListener("change", () => {
  const lang = languageSelect.value;
  codeOutput.className = "language-" + lang;   // update code block class
  Prism.highlightElement(codeOutput);              // re-highlight
});

languageSelect.addEventListener("change", () => {
  let lang = languageSelect.value;

  // Map some dropdown values to Prism class names
  if (lang === "c++") lang = "cpp";

  codeOutput.className = "language-" + lang;
  Prism.highlightElement(codeOutput);
});


