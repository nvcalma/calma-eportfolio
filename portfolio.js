// Edit these two lines to update every header and footer.
const studentName = "Your Name";
const classSection = "Class Section";

document.querySelectorAll(".identity").forEach(block => {
  block.innerHTML = `
    <strong></strong><span></span>`;
  block.querySelector("strong").textContent = studentName;
  block.querySelector("span").textContent = classSection;
});
