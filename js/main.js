document.addEventListener('DOMContentLoaded', function() {
    console.log('Site carregado!');
    
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰ Menu';
    
    const nav = document.querySelector('nav');
    const navList = document.querySelector('nav ul');
    
    if (nav && navList) {
        nav.insertBefore(menuToggle, navList);
        
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
    }
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});