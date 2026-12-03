(function () {
  var students = [];
  var form = document.getElementById("studentForm");
  var idInput = document.getElementById("studentId");
  var avgInput = document.getElementById("studentAvg");
  var errorBox = document.getElementById("errorBox");
  var allBody = document.getElementById("allBody");
  var failBody = document.getElementById("failBody");

  function fmt(n) {
    return String(Math.round(n * 100) / 100);
  }

  function emptyRow(cols, text) {
    var tr = document.createElement("tr");
    tr.className = "empty-row";
    var td = document.createElement("td");
    td.colSpan = cols;
    td.textContent = text;
    tr.appendChild(td);
    return tr;
  }

  function addRow(body, values) {
    var tr = document.createElement("tr");
    values.forEach(function (v) {
      var td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    });
    body.appendChild(tr);
  }

  function render() {
    allBody.innerHTML = "";
    failBody.innerHTML = "";
    if (students.length === 0) {
      allBody.appendChild(emptyRow(2, "لا توجد بيانات"));
    }
    students.forEach(function (s) {
      addRow(allBody, [s.id, fmt(s.avg)]);
    });
    var failing = students.filter(function (s) {
      return s.avg >= 40 && s.avg <= 49;
    });
    if (failing.length === 0) {
      failBody.appendChild(emptyRow(3, "لا يوجد طلاب متعثرون"));
    }
    failing.forEach(function (s) {
      addRow(failBody, [s.id, fmt(s.avg), fmt(Math.min(s.avg + 5, 50))]);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = idInput.value.trim();
    var raw = avgInput.value.trim();
    var avg = Number(raw);
    errorBox.textContent = "";
    if (id === "") {
      errorBox.textContent = "ادخل رقم الطالب";
      return;
    }
    if (raw === "" || isNaN(avg) || avg < 0 || avg > 100) {
      errorBox.textContent = "ادخل متوسط صحيح من 0 إلى 100";
      return;
    }
    if (students.some(function (s) { return s.id === id; })) {
      errorBox.textContent = "رقم الطالب موجود بالفعل";
      return;
    }
    students.push({ id: id, avg: avg });
    idInput.value = "";
    avgInput.value = "";
    idInput.focus();
    render();
  });

  render();
})();
