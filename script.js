function selectSubject() {
    var subjects = document.getElementsByName("subject");
    var selected = "";

    for (var i = 0; i < subjects.length; i++) {
        if (subjects[i].checked) {
            selected = subjects[i].value;
        }
    }

    document.getElementById("message").innerHTML =
        "You selected: " + selected;

    return false;
}