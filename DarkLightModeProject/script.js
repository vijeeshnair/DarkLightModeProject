# Update package.json to add dev script
$packageJson = Get-Content package.json | ConvertFrom-Json
$packageJson.scripts.dev = "npm start"
$packageJson | ConvertTo-Json -Depth 10 | Out-File package.json -Encoding UTF8

# Also, let's verify the current scripts
Write-Host "Available scripts:"
npm runconst themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const toggleText = themeToggle.querySelector('.toggle-text');
const currentThemeSpan = document.getElementById('current-theme');
const footerThemeSpan = document.getElementById('footer-theme');
const lastSwitchedSpan = document.getElementById('last-switched');
const body = document.body;
const themes = {
    'light-mode': {
        name: 'Light',
        icon: 'fa-moon',
        buttonText: 'Dark Mode'
    },
    'dark-mode': {
        name: 'Dark',
        icon: 'fa-sun',
        buttonText: 'Light Mode'
    }
};
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    const lastSwitched = localStorage.getItem('lastSwitched') || 'Never';
    body.className = savedTheme;
    updateThemeDisplay(savedTheme);
    lastSwitchedSpan.textContent = lastSwitched;
    updateMetaThemeColor(savedTheme);
}
function updateThemeDisplay(theme) {
    const themeConfig = themes[theme];
    themeIcon.className = `fas ${themeConfig.icon}`;
    toggleText.textContent = themeConfig.buttonText;
    currentThemeSpan.textContent = themeConfig.name;
    footerThemeSpan.textContent = `${themeConfig.name} Mode`;
    themeToggle.setAttribute('aria-label', `Switch to ${themeConfig.buttonText}`);
}
function updateMetaThemeColor(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.name = 'theme-color';
        document.head.appendChild(metaThemeColor);
    }
    
    metaThemeColor.content = theme === 'dark-mode' ? '#121212' : '#f8f9fa';
}
function toggleTheme() {
    const isDarkMode = body.classList.contains('dark-mode');
    const newTheme = isDarkMode ? 'light-mode' : 'dark-mode';
    body.className = newTheme;
    localStorage.setItem('theme', newTheme);
    localStorage.setItem('lastSwitched', new Date().toLocaleString());
    updateThemeDisplay(newTheme);
    updateMetaThemeColor(newTheme);
    lastSwitchedSpan.textContent = new Date().toLocaleString();
    themeToggle.style.transform = 'scale(0.95)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 150);
    console.log(`Theme switched to: ${newTheme}`);
}
themeToggle.addEventListener('click', toggleTheme);
themeToggle.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggleTheme();
    }
});
if (window.matchMedia) {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark-mode' : 'light-mode';
            body.className = newTheme;
            updateThemeDisplay(newTheme);
            updateMetaThemeColor(newTheme);
        }
    });
}
document.addEventListener('DOMContentLoaded', initializeTheme);
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleTheme,
        initializeTheme,
        updateThemeDisplay
    };
}