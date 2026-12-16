// Edit these two lines to update every header and footer.
const studentName = "Nathanniel Calma";
const classSection = "C506-301I";

document.querySelectorAll(".identity").forEach(block => {
  block.innerHTML = `
    <strong></strong><span></span>`;
  block.querySelector("strong").textContent = studentName;
  block.querySelector("span").textContent = classSection;
});
