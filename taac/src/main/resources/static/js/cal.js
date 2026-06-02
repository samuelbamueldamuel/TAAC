
function clearCalendar() {
    const calendar = document.getElementById("calendar");
    const children = Array.from(calendar.children);
    children.forEach(child => {
        if(child.classList.contains("daySquare") || child.classList.contains("emptyDaySquare")) {
            calendar.removeChild(child);
        }
    });
}
function defaultCalendar() {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    generateCalendar(currentMonth);
}
function generateCalendar(monthNumber) {
    monthNumber = Number(monthNumber);
    console.log("generateCalendar called with monthNumber:", monthNumber);
    console.log("Number of days in month: ", new Date(new Date().getFullYear(), monthNumber + 1, 0).getDate());
    clearCalendar();
    const calendar = document.getElementById("calendar");
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    
    // Get last day of the month by going to first day of next month and subtracting 1 day
    const lastDayOfMonth = new Date(year, monthNumber + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    firstDayOfMonth = new Date(year, monthNumber, 1).getDay();
    
    console.log("Month:", monthNumber, "Days:", daysInMonth, "First Day:", firstDayOfMonth);

    // Add empty squares for days before the first day of the month
    if(firstDayOfMonth === 0) {
        firstDayOfMonth = 7; // Adjust for Sunday being 0
    }
    for (let i = 0; i < firstDayOfMonth - 1; i++) {
        const emptySquare = document.createElement("div");
        emptySquare.classList.add("emptyDaySquare");
        calendar.appendChild(emptySquare);
    }

    // Add squares for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const daySquare = document.createElement("div");
        daySquare.classList.add("daySquare");
        daySquare.textContent = day;~~~~~~~~~~~~
        calendar.appendChild(daySquare);
    }
    document.querySelectorAll(".daySquare").forEach(square => {
        square.style.cursor = "pointer";
        square.addEventListener("click", function() {
            const month = new Date().getMonth();  // Get current month (0-11)
            window.location.href = `/calendar/day/${square.textContent}/month/${month}`;
        });
    });
}
function displayMonthName(monthNumber) {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const monthNameElement = document.getElementById("monthName");
    monthNameElement.textContent = monthNames[monthNumber];
}


