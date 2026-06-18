/* NAV SECTION  */



const toggleBtn = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('mobileSidebar');
const overlay = document.getElementById('sidebarOverlay');
const closeBtn = document.getElementById('sidebarClose');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('open');
  toggleBtn.classList.add('open');
  toggleBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('sidebar-open');
}
function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
  toggleBtn.classList.remove('open');
  toggleBtn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('sidebar-open');
}
toggleBtn.addEventListener('click', () => sidebar.classList.contains('open') ? closeSidebar() : openSidebar());
overlay.addEventListener('click', closeSidebar);
closeBtn.addEventListener('click', closeSidebar);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar(); });
window.addEventListener('resize', () => { if (window.innerWidth >= 768 && sidebar.classList.contains('open')) closeSidebar(); });



/* HERO STATS */

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = +counter.dataset.target;
                const symbol = counter.dataset.symbol || "+";

                let count = 0;
                const increment = target / 100;

                const updateCounter = () => {

                    if (count < target) {

                        count += increment;

                        if (count > target) count = target;

                        counter.innerText =
                            Math.floor(count) +
                            (count >= target ? symbol : "");

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.innerText = target + symbol;

                    }

                };

                updateCounter();

                observer.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });

});



