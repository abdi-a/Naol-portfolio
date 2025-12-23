// Simple script to set the current year in the footer
document.addEventListener('DOMContentLoaded', function() {
    const yearSpan = document.getElementById('year');
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = currentYear;
    
    console.log('Welcome to Naol\'s portfolio!');
});
