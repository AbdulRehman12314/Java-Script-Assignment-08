alert("Welcome! :) !! \nto my JavaScript Assignment: 08 (31-34)")

// Central UI Update Function
function updateUI(title, msg) {
    document.getElementById("res-title").innerText = "MODULE: " + title;
    document.getElementById("res-content").innerHTML = msg;
}

// 1. Current Date/Time [cite: 212]
function dateTask1() {
    updateUI("CURRENT DATE", new Date());
}

// 2. Month Name [cite: 214]
function dateTask2() {
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var d = new Date();
    updateUI("MONTH", "Current month: " + months[d.getMonth()]);
}

// 3. Day Abbreviation [cite: 216]
function dateTask3() {
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    updateUI("DAY", "Today is " + days[new Date().getDay()]);
}

// 4. Weekend Check [cite: 220]
function dateTask4() {
    var day = new Date().getDay();
    var msg = (day === 0 || day === 6) ? "It's Fun day" : "It's a working day";
    updateUI("WEEKEND", msg);
}

// 5. Month Period [cite: 224]
function dateTask5() {
    var msg = (new Date().getDate() < 16) ? "First fifteen days of the month" : "Last days of the month";
    updateUI("PERIOD", msg);
}

// 6. Minutes since 1970 [cite: 226]
function dateTask6() {
    var d = new Date();
    var ms = d.getTime();
    var mins = ms / (1000 * 60);
    updateUI("EPOCH", "Current Date: " + d + "<br>MS since 1970: " + ms + "<br>Minutes since 1970: " + mins);
}

// 7. AM/PM [cite: 229]
function dateTask7() {
    var hours = new Date().getHours();
    var msg = (hours < 12) ? "It's AM" : "It's PM";
    alert(msg);
    updateUI("TIME TEST", msg);
}

// 8. Later Date (Dec 31, 2020) [cite: 233]
function dateTask8() {
    updateUI("LATER DATE", "Later date: " + new Date("Dec 31, 2020"));
}

// 9. Ramadan Elapsed Days [cite: 235]
function dateTask9() {
    var ramadan = new Date("June 18, 2015");
    var diff = new Date() - ramadan;
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    updateUI("RAMADAN", days + " days have passed since 1st Ramadan, 2015");
}

// 10. Seconds since 2015 [cite: 238]
function dateTask10() {
    var start2015 = new Date("Jan 1, 2015");
    var seconds = Math.floor((new Date() - start2015) / 1000);
    updateUI("TIME ELAPSED", seconds + " seconds passed since start of 2015");
}

// 11. 1 Hour Ago [cite: 242, 243]
function dateTask11() {
    var d = new Date();
    var current = new Date(d.getTime());
    d.setHours(d.getHours() - 1);
    updateUI("TIME RESET", "Current: " + current + "<br>1 hour ago: " + d);
}

// 12. 100 Years Back [cite: 245]
function dateTask12() {
    var d = new Date();
    d.setFullYear(d.getFullYear() - 100);
    alert("100 years back: " + d);
    updateUI("HISTORY", "Date 100 years ago: " + d);
}

// 13. Birth Year [cite: 247]
function dateTask13() {
    var age = prompt("Enter your age:");
    var birthYear = new Date().getFullYear() - age;
    updateUI("BIRTH YEAR", "Your age is " + age + "<br>Birth year is " + birthYear);
}

// 14. KE Bill [cite: 249, 262]
function dateTask14() {
    var units = 410, charges = 16, net = units * charges, surcharge = 350;
    updateUI("KE BILL", 
        "Customer: ABC Customer<br>Units: " + units + "<br>Net Amount: " + net.toFixed(2) + 
        "<br>Gross Amount: " + (net + surcharge).toFixed(2));
}