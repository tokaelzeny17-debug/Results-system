let students = [
    { name: "نور محمد أحمد", d1: 90, d2: 85, d3: 88, d4: 92 },
    { name: "أحمد محمود السيد", d1: 80, d2: 75, d3: 70, d4: 85 },
    { name: "مريم أشرف علي", d1: 95, d2: 90, d3: 88, d4: 91 },
    { name: "يوسف خالد حسن", d1: 70, d2: 65, d3: 72, d4: 68 },
    { name: "سارة إبراهيم محمد", d1: 45, d2: 42, d3: 48, d4: 44 },
    { name: "عمر سامي عبد الله", d1: 40, d2: 45, d3: 41, d4: 48 },
    { name: "حبيبة تامر فكري", d1: 49, d2: 46, d3: 47, d4: 45 },
    { name: "كريم وليد عادل", d1: 43, d2: 44, d3: 42, d4: 41 },
    { name: "فرح حسام الدين", d1: 20, d2: 15, d3: 30, d4: 10 },
    { name: "مصطفى رضا حامد", d1: 35, d2: 30, d3: 25, d4: 32 },
    { name: "جنة عماد الدين", d1: 10, d2: 20, d3: 15, d4: 5 },
    { name: "علي محمود فتحي", d1: 55, d2: 60, d3: 52, d4: 58 }
];

students = students.map(function(s) {
    s.avg = (s.d1 + s.d2 + s.d3 + s.d4) / 4;
    return s;
});

function showList() {
    let table = "<table><tr><th>اسم الطالب</th><th>برمجة</th><th>مالية</th><th>تطبيقات</th><th>أساليب</th><th>المتوسط</th></tr>";

    table += students.map(function(s) {
        return "<tr><td>" + s.name + "</td><td>" + s.d1 + "</td><td>" + s.d2 + "</td><td>" + s.d3 + "</td><td>" + s.d4 + "</td><td><b>" + s.avg + "</b></td></tr>";
    }).join("");

    table += "</table>";
    document.getElementById("list").innerHTML = table;
}

showList();

function addStudent() {
    let name = document.getElementById("name").value;
    let d1 = document.getElementById("g1").value;
    let d2 = document.getElementById("g2").value;
    let d3 = document.getElementById("g3").value;
    let d4 = document.getElementById("g4").value;

    if (name == "") {
        document.getElementById("error").innerHTML = "اكتبي اسم الطالب الاول";
        return;
    }

    if (d1 > 100 || d1 < 0 || d2 > 100 || d2 < 0 || d3 > 100 || d3 < 0 || d4 > 100 || d4 < 0) {
        document.getElementById("error").innerHTML = "الدرجات لازم تكون بين 0 و 100";
        return;
    }

    document.getElementById("error").innerHTML = "";

    d1 = Number(d1);
    d2 = Number(d2);
    d3 = Number(d3);
    d4 = Number(d4);

    let avg = (d1 + d2 + d3 + d4) / 4;

    students.push({ name: name, d1: d1, d2: d2, d3: d3, d4: d4, avg: avg });
    showList();

    document.getElementById("name").value = "";
    document.getElementById("g1").value = "";
    document.getElementById("g2").value = "";
    document.getElementById("g3").value = "";
    document.getElementById("g4").value = "";
    document.getElementById("att").value = "";
}

function mercy() {
    let struggling = students.filter(function(s) {
        return s.avg >= 40 && s.avg <= 49;
    });

    if (struggling.length == 0) {
        document.getElementById("report").innerHTML = "مفيش طلاب متعثرين";
        return;
    }

    let table = "<table><tr><th>اسم الطالب</th><th>المتوسط قبل</th><th>المتوسط بعد الرأفة</th></tr>";

    table += struggling.map(function(s) {
        return "<tr><td>" + s.name + "</td><td>" + s.avg + "</td><td><b>" + (s.avg + 5) + "</b></td></tr>";
    }).join("");

    table += "</table>";
    document.getElementById("report").innerHTML = table;
}