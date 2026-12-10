const button = document.getElementById("button");
const input = document.getElementById("input");
const output = document.getElementById("output");


function getscore() {
    return Number(input.value);
}

function getGradeMessage(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

function showMessage(text) {
    output.textContent = text;
}

function handleCheckClick() {
    showMessage(getGradeMessage(getscore()));
}




button.addEventListener("click", handleCheckClick);