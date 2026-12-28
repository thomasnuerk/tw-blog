/**
 * Removes the placeholder of `img[data-skeleton]` once the image has loaded.
 *
 * Only placeholders on screen are animated (`data-skeleton="visible"`): most
 * images are lazy, and animating all of them would keep the browser busy.
 */
const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
        if (target.hasAttribute("data-skeleton")) {
            target.setAttribute("data-skeleton", isIntersecting ? "visible" : "");
        }
    }
});

function finish(img: Element) {
    observer.unobserve(img);
    img.removeAttribute("data-skeleton");
}

function init() {
    observer.disconnect();
    for (const img of document.querySelectorAll<HTMLImageElement>("img[data-skeleton]")) {
        if (img.complete) finish(img);
        else observer.observe(img);
    }
}

// Neither event bubbles, so listen in the capture phase
for (const type of ["load", "error"]) {
    document.addEventListener(
        type,
        ({ target }) => {
            if (target instanceof HTMLImageElement) finish(target);
        },
        true,
    );
}

init();
document.addEventListener("astro:after-swap", init);
