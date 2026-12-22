const button = document.getElementById('click-button');

button.addEventListener('click', () => {
    alert('Button was clicked! Click OK to see a fun fact about boba!'); 
    button.textContent = 'Did you know? Boba tea was invented in Taiwan inthe 1980s!';
});