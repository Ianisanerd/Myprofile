function showMessage() {
    const msg = document.getElementById("msg");

    if (msg.innerText === "") {
        msg.innerText = "I am Gian Rolan B. Salas, a BS Information Technology student at ACLC Mandaue.";
    } else {
        msg.innerText = "";
    }
}
