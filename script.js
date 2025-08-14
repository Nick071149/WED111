let attendanceData = [];

document.getElementById("attendanceForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    if (!name) return;

    let dateTime = new Date().toLocaleString("th-TH", { 
        timeZone: "Asia/Bangkok",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    attendanceData.push({ name, dateTime });

    let table = document.getElementById("attendanceTable");
    let row = table.insertRow();
    row.insertCell(0).textContent = name;
    row.insertCell(1).textContent = dateTime;

    document.getElementById("name").value = "";
});

// ฟังก์ชัน export CSV
document.getElementById("exportBtn").addEventListener("click", function() {
    if (attendanceData.length === 0) {
        alert("ไม่มีข้อมูลให้ส่งออก");
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,ชื่อพนักงาน,วัน-เวลา เข้างาน\n";
    attendanceData.forEach(row => {
        csvContent += `${row.name},${row.dateTime}\n`;
    });

    let encodedUri = encodeURI(csvContent);
    let link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});
