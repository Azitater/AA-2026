// Main - Settings storage helpers
function readSetting(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function saveSetting(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn("Settings could not be saved:", error);
    }
}

// Main - Theme toggle (light / dark)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

applyTheme(readSetting("azersoft-theme") || "light");

themeToggle.addEventListener("click", function () {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    saveSetting("azersoft-theme", nextTheme);
});

// Main - jQuery features
$(function () {
    const $menu = $("#navMenu");
    const $menuToggle = $(".nav-toggle");
    const $backToTop = $(".back-to-top");
    const headerHeight = $(".site-header").outerHeight();

    // Main - Mobile menu (jQuery slideToggle)
    $menuToggle.on("click", function () {
        const isOpen = $(this).toggleClass("open").hasClass("open");
        $(this).attr("aria-expanded", isOpen);
        $menu.stop().slideToggle(250);
    });

    $(window).on("resize", function () {
        if (window.innerWidth > 768) {
            $menu.removeAttr("style");
            $menuToggle.removeClass("open").attr("aria-expanded", false);
        }
    });

    // Main - Smooth scroll for anchor links (jQuery animate)
    $('a[href^="#"]').on("click", function (event) {
        const targetId = $(this).attr("href");
        if (targetId === "#") return;

        const $target = $(targetId);
        if (!$target.length) return;

        event.preventDefault();
        $("html, body").animate({ scrollTop: $target.offset().top - headerHeight }, 600);
    });

    // Main - Back to top button (jQuery fadeIn / fadeOut)
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 400) {
            $backToTop.fadeIn(200);
        } else {
            $backToTop.fadeOut(200);
        }
    });

    $backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 600);
    });
});
