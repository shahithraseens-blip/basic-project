document.addEventListener("DOMContentLoaded", () => {
    const lazyImages = document.querySelectorAll(".lazy");

    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function loadImages() {
        lazyImages.forEach(img => {
            if (isInViewport(img) && !img.classList.contains("loaded")) {
                img.src = img.dataset.src;
                img.onload = () => img.classList.add("loaded");
            }
        });
    }

    window.addEventListener("scroll", loadImages);
    loadImages(); // Initial check
});