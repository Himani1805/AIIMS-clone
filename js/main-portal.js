(function () {
    var slides = document.querySelectorAll(".slide");
    var dotsWrap = document.getElementById("slideDots");
    var hero = document.querySelector(".hero");
    var index = 0;
    var timer = null;

    function showSlide(n) {
        if (!slides.length) return;
        index = (n + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
            var on = i === index;
            slide.classList.toggle("active", on);
            slide.setAttribute("aria-hidden", on ? "false" : "true");
        });
        dotsWrap.querySelectorAll("button").forEach(function (dot, i) {
            dot.classList.toggle("active", i === index);
            if (i === index) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
        });
    }

    slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));
        dot.addEventListener("click", function () {
            showSlide(i);
            restart();
        });
        dotsWrap.appendChild(dot);
    });

    function stop() { clearInterval(timer); }
    function restart() {
        stop();
        timer = setInterval(function () { showSlide(index + 1); }, 4500);
    }

    document.getElementById("slidePrev").addEventListener("click", function () {
        showSlide(index - 1);
        restart();
    });
    document.getElementById("slideNext").addEventListener("click", function () {
        showSlide(index + 1);
        restart();
    });
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", restart);
    hero.addEventListener("focusin", stop);
    hero.addEventListener("focusout", restart);
    showSlide(0);
    restart();

    var menuBtn = document.getElementById("menuToggle");
    var navList = document.getElementById("navList");

    function setMenu(open) {
        navList.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    menuBtn.addEventListener("click", function () {
        setMenu(!navList.classList.contains("open"));
    });
    navList.addEventListener("click", function (e) {
        if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
        if (window.innerWidth > 1279) setMenu(false);
    });

    document.querySelectorAll(".tabs").forEach(function (group) {
        group.addEventListener("click", function (e) {
            var btn = e.target.closest(".tab");
            if (!btn) return;
            var panel = document.getElementById(btn.dataset.tab);
            group.querySelectorAll(".tab").forEach(function (tab) {
                tab.classList.remove("active");
                tab.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            group.parentElement.querySelectorAll(".tab-panel").forEach(function (item) {
                item.hidden = true;
                item.classList.remove("active");
            });
            panel.hidden = false;
            panel.classList.add("active");
        });
    });

    var fontScale = 100;
    document.querySelectorAll(".font-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            var dir = Number(btn.dataset.font);
            fontScale = dir === 0 ? 100 : Math.min(140, Math.max(80, fontScale + dir * 10));
            document.documentElement.style.fontSize = fontScale + "%";
        });
    });

    document.getElementById("themeBtn").addEventListener("click", function () {
        document.body.classList.add("hc");
    });
    document.getElementById("themeReset").addEventListener("click", function () {
        document.body.classList.remove("hc");
    });

    var searchMsg = document.getElementById("searchMsg");
    document.getElementById("searchForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var input = document.getElementById("siteSearch");
        var q = input.value.trim();
        if (!q) {
            searchMsg.hidden = false;
            input.focus();
            return;
        }
        searchMsg.hidden = true;
        window.open("https://www.google.com/search?q=site:aiims.edu+" + encodeURIComponent(q), "_blank");
    });

    var track = document.getElementById("galleryTrack");
    var galleryDots = document.getElementById("galleryDots");
    var galleryFigures = track.querySelectorAll("figure");

    function galleryStep() {
        var fig = galleryFigures[0];
        if (!fig) return 200;
        var gap = parseFloat(getComputedStyle(track).gap) || 8;
        return fig.getBoundingClientRect().width + gap;
    }

    function galleryIndex() {
        return Math.round(track.scrollLeft / galleryStep());
    }

    function syncGalleryDots() {
        var current = galleryIndex();
        galleryDots.querySelectorAll("button").forEach(function (dot, i) {
            dot.classList.toggle("active", i === current);
        });
    }

    galleryFigures.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", "Show gallery item " + (i + 1));
        dot.addEventListener("click", function () {
            track.scrollTo({ left: i * galleryStep(), behavior: "smooth" });
        });
        galleryDots.appendChild(dot);
    });
    syncGalleryDots();
    track.addEventListener("scroll", syncGalleryDots);

    document.getElementById("galPrev").addEventListener("click", function () {
        track.scrollBy({ left: -galleryStep(), behavior: "smooth" });
    });
    document.getElementById("galNext").addEventListener("click", function () {
        track.scrollBy({ left: galleryStep(), behavior: "smooth" });
    });

    var toTop = document.getElementById("toTop");
    window.addEventListener("scroll", function () {
        toTop.classList.toggle("show", window.scrollY > 360);
    });
    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();
