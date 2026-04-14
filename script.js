function addSubject() {
    let container = document.getElementById("subjects");
    let div = document.createElement("div");
    div.className = "subject";
    div.innerHTML = `
        <input type="text" placeholder="Subject Name">
        <input type="number" placeholder="Marks (out of 100)">
        <button class="remove-btn">Remove</button>
    `;
    div.querySelector(".remove-btn").onclick = () => {
        div.remove();
    };
    container.appendChild(div);
}

function calculatePercentage() {
    let subjectDivs = document.querySelectorAll(".subject");
    let marks = [];
    subjectDivs.forEach(div => {
        let name = div.children[0].value;
        let mark = parseFloat(div.children[1].value);
        if (!isNaN(mark)) {
            marks.push({ name, mark });
        }
    });
    if (marks.length < 5) {
        alert("Enter at least 5 subjects");
        return;
    }
    marks.sort((a, b) => b.mark - a.mark);
    let top5 = marks.slice(0, 5);
    let total = top5.reduce((sum, s) => sum + s.mark, 0);
    let percentage = (total / 500 * 100).toFixed(2);
    document.getElementById("result").innerText = 
        "Percentage: " + percentage + "%";
    let list = "Top 5 Subjects:<br>";
    top5.forEach(s => {
        list += `${s.name} (${s.mark})<br>`;
    });
    document.getElementById("selectedSubjects").innerHTML = list;
}