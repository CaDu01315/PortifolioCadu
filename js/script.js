function clickMenu() {
    if (mainmenu.style.display == 'block') {
        mainmenu.style.display = 'none'
    } else {
        mainmenu.style.display = 'block'
    }
}

function alterarTamanho() {
    if (window.innerWidth >= 768) {
        mainmenu.style.display = 'block'
    } else {
        mainmenu.style.display = 'none'
    }
}

const themeToggle = document.getElementById('dark-theme');
const body = document.body;

function setTheme(isDark) {
  body.classList.toggle('dark-mode', isDark);
  themeToggle.textContent = isDark ? 'dark_mode' : 'clear_day';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Ao carregar a página, verifica preferência salva (ou do sistema)
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
  setTheme(savedTheme === 'dark');
} else {
  setTheme(prefersDark);
}

// Ao clicar, inverte o tema atual
themeToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark-mode');
  setTheme(!isDark);
});