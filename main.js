document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
    ScrollSmoother.create({
        smooth: 1,
        effects: true,
    });
});


function loadSVG() {
    fetch("city.svg")
        .then((response) => { return response.text(); })
        .then((svg) => {
            document.getElementById('bgImage').innerHTML = svg;
            document.querySelector('#bgImage svg').setAttribute("preserveAspectRatio", "xMidYMid slice");
            setAnimationScroll();
        })
}
loadSVG();

function setAnimationScroll() {
    const small = window.matchMedia("(max-width: 991px)")
    const xSmall = window.matchMedia("(max-width: 767px)")
    let timeline = gsap.timeline(
        {
            scrollTrigger: {
                trigger: "#main",
                start: "top top",
                end: "+=2000",
                scrub: true,
            }
        }
    )

    timeline.add([
        gsap.to("#bgImage svg", 2, {
            scale: xSmall.matches ? 1 : small.matches ? 1.3 : 1.5
        }),
        gsap.to("#full_city", 2, {
            opacity: 0
        })
    ])
        .add([
            gsap.to("#building_top", 2, {
                y: -200,
                opacity: 0
            }),
            gsap.to("#wall_side", 2, {
                x: -200,
                opacity: 0
            }),
            gsap.to("#wall_front", 2, {
                x: 200, y: 200,
                opacity: 0
            })
        ])
        .add([
            gsap.to("#interior_wall_side", 2, {
                x: -200,
                opacity: 0
            }),
            gsap.to("#interior_wall_top", 2, {
                y: -200,
                opacity: 0
            }),
            gsap.to("#interior_wall_side_2", 2, {
                opacity: 0
            }),
            gsap.to("#interior_wall_front", 2, {
                opacity: 0
            })
        ])
        .add([
            gsap.to("#bgImage", 2, {
                scale: 1.5,
            }),
            gsap.to("#bgImage", 2, {
                opacity: 0
            }),
        ]);
}