
function clearCalendar() {
    const calendar = document.getElementById("calendar");
    const children = Array.from(calendar.children);
    children.forEach(child => {
        if(child.classList.contains("daySquare")) {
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
    
    const calendar = document.getElementById("calendar");
    // const currentDate = new Date();
    // const currentMonth = currentDate.getMonth();
    const date = new Date(2026, monthNumber)
    console.log("generateCalendar called with monthNumber:", monthNumber);
    const daysInMonth = new Date(date.getFullYear(), monthNumber + 1, 0).getDate();

    firstDayOfMonth = new Date(date.getFullYear(), monthNumber, 1).getDay();

   
   
   if(firstDayOfMonth === 0) {
        firstDayOfMonth = 7; // Adjust for Sunday being 0
    }
    

     // Add empty squares for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth - 1; i++) {
        console.log("First Day Of Month: ", firstDayOfMonth);
        const emptySquare = document.createElement("div");
        emptySquare.classList.add("emptyDaySquare");
        calendar.appendChild(emptySquare);
    }

    // Add squares for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const daySquare = document.createElement("div");
        daySquare.classList.add("daySquare");
        daySquare.textContent = day;
        calendar.appendChild(daySquare);
    }
    document.querySelectorAll(".daySquare").forEach(square => {
        square.style.cursor = "pointer";
        square.addEventListener("click", function() {
            window.location.href = "page.html";
        });
    });
    displayMonthName(monthNumber);
    
}

function displayMonthName(monthNumber) {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const monthNameElement = document.getElementById("monthName");
    monthNameElement.textContent = monthNames[monthNumber];
}


