document.getElementById("attendanceForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    if (!name) return; // ป้องกันการบันทึกถ้าไม่ได้เลือก

    // แสดงวันและเวลาประเทศไทย
    let dateTime = new Date().toLocaleString("th-TH", { 
        timeZone: "Asia/Bangkok",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    let table = document.getElementById("attendanceTable");
    let row = table.insertRow();
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);

    cell1.textContent = name;
    cell2.textContent = dateTime;

    document.getElementById("name").value = "";
});
