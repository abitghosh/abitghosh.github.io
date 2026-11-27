document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Profile photo fallback (shows initials if photo is missing) ---------- */
    var photo = document.querySelector(".profile-image");
    var initials = document.querySelector(".profile-initials");
    function showInitials() {
        if (photo) photo.style.display = "none";
        if (initials) initials.style.display = "flex";
    }
    if (photo) {
        photo.addEventListener("error", showInitials);
        if (photo.complete && photo.naturalWidth === 0) showInitials();
    }

    /* ---------- Light / dark mode ---------- */
    var toggle = document.getElementById("themeToggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            try { localStorage.setItem("theme", next); } catch (e) {}
        });
    }

    /* ---------- Mobile menu ---------- */
    var menuButton = document.getElementById("mobileMenuButton");
    var mobileMenu = document.getElementById("mobileMenu");
    if (menuButton && mobileMenu) {
        menuButton.addEventListener("click", function (e) {
            e.stopPropagation();
            var open = mobileMenu.classList.toggle("show");
            menuButton.setAttribute("aria-expanded", open ? "true" : "false");
        });
        document.addEventListener("click", function (e) {
            if (!mobileMenu.contains(e.target) && !menuButton.contains(e.target)) {
                mobileMenu.classList.remove("show");
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* ---------- Soft fade between pages ---------- */
    document.querySelectorAll(".nav-link, .mobile-menu-link").forEach(function (link) {
        link.addEventListener("click", function (e) {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || this.target === "_blank") return;
            var target = new URL(this.href, window.location.href);
            if (target.pathname === window.location.pathname) { e.preventDefault(); return; }
            e.preventDefault();
            document.body.classList.add("page-exit");
            setTimeout(function () { window.location.href = target.href; }, 220);
        });
    });
    window.addEventListener("pageshow", function () { document.body.classList.remove("page-exit"); });

    /* ---------- Publication filter ---------- */
    var filterButtons = document.querySelectorAll(".pub-filter button");
    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterButtons.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            var type = btn.getAttribute("data-filter");
            document.querySelectorAll(".pub-item").forEach(function (item) {
                var show = type === "all" || item.getAttribute("data-type") === type;
                item.style.display = show ? "" : "none";
            });
            document.querySelectorAll(".pub-year").forEach(function (heading) {
                var el = heading.nextElementSibling, visible = false;
                while (el && !el.classList.contains("pub-year")) {
                    if (el.classList.contains("pub-item") && el.style.display !== "none") visible = true;
                    el = el.nextElementSibling;
                }
                heading.style.display = visible ? "" : "none";
            });
        });
    });

    /* ---------- Footer year ---------- */
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
});
