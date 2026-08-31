function calculateFlames() {

    // Get names from input
    let s1 = document.getElementById("boyName").value
        .trim()
        .toLowerCase();

    let s2 = document.getElementById("girlName").value
        .trim()
        .toLowerCase();

    // Check whether names are entered
    if (s1 === "" || s2 === "") {
        document.getElementById("result").innerText =
            "Please enter both names.";
        return;
    }

    // Remove spaces
    s1 = s1.replaceAll(" ", "");
    s2 = s2.replaceAll(" ", "");

    // Convert strings into arrays
    let s1l = s1.split("");
    let s2l = s2.split("");

    // Remove matching characters
    for (let i = 0; i < s1l.length; i++) {

        let ch = s1l[i];

        let index = s2l.indexOf(ch);

        if (index !== -1) {

            s1l.splice(i, 1);
            s2l.splice(index, 1);

            i--;
        }
    }

    // Count remaining characters
    let ans = s1l.length + s2l.length;

    // FLAMES list
    let flam = [
        "Friends",
        "Love",
        "Affection",
        "Marriage",
        "Enemy",
        "Sister"
    ];

    // Remove elements until one remains
    while (flam.length > 1) {

        let idx = ans % flam.length;

        if (idx === 0) {

            flam.pop();

        } else {

            flam.splice(idx - 1, 1);

            let temp = [];

            for (let i = idx - 1; i < flam.length; i++) {
                temp.push(flam[i]);
            }

            for (let i = 0; i < idx - 1; i++) {
                temp.push(flam[i]);
            }

            flam = temp;
        }
    }

    // Display result
    document.getElementById("result").innerText =
        "Relationship: " + flam[0];
}
