function updateClock() {
    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {day: "2-digit", month: "long", year: "numeric"});
    const time = now.toLocaleTimeString("en-IN", {hour: "2-digit",minute: "2-digit",hour12: true});

    document.getElementById("clock").textContent = date + " · " + time;}

updateClock();
setInterval(updateClock, 1000);
