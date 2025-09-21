// Theme
function theme() {
    const darkBtn = document.getElementById('darkBtn');
    const lightBtn = document.getElementById('lightBtn');

    document.body.classList.toggle('light');

    if(document.body.classList.contains('light')) {
        darkBtn.style.display = 'none';
        lightBtn.style.display = 'block';
    } else {
        darkBtn.style.display = 'block';
        lightBtn.style.display = 'none';
    }
}

// Menu Toggle
const menuItems = document.querySelectorAll('.nav .item');

menuItems.forEach(item=> {
    item.addEventListener('click', () => {
        menuItems.forEach(item => item.classList.remove('active'));
        item.classList.add('active');     
    }); 
})