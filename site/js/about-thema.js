document.addEventListener("DOMContentLoaded", () => {
    const backgrounds = document.querySelectorAll(".bg");
    const sections = document.querySelectorAll(".scroll-section");

    if (backgrounds.length !== sections.length) {
        console.warn("bgとsectionの数が一致していません");
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const index = [...sections].indexOf(entry.target);

                backgrounds.forEach((bg, i) => {
                    bg.classList.toggle("is-active", i === index);
                });
            });
        },
        {
            rootMargin: "-50% 0px -50% 0px", // 画面中央
        }
    );

    sections.forEach((section) => observer.observe(section));
});



