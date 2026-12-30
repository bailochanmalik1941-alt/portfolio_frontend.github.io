// Get the element where the clock will be displayed
const clockElement = document.getElementById('clock');

// Function to update the clock display
function updateClock() {
  const now = new Date(); // Get the current date and time
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Format the time with leading zeros if necessary
const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // Update the content of the clock element
   clockElement.textContent = formattedTime;
}

// Call updateClock immediately to display the initial time
updateClock();

// Set an interval to call updateClock every 1000 milliseconds (1 second)
const clockInterval = setInterval(updateClock, 1000);

// To stop the clock later, you can use clearInterval(clockInterval);