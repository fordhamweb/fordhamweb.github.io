const movebox = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    yoyo: true
});

// Animate the first box
movebox.to(".box1", {
    x: 500,
    scale: 1.5,
    rotate: 360,
    opacity: 0,
    duration: 2
});
// animate the second box after the first
movebox.to(".box2", {
    x: -500,
    scale: 2,
    rotate: -360,
    opacity: 0,
    duration: 2
});
// animate the third box
movebox.to(".box3", {
    y: 500,
    scale: 3,
    rotate: 360,
    opacity: 0,
    duration: 2
});

// GSAP scrolltrigger 
gsap.registerPlugin(ScrollTrigger);

const stickit = document.querySelectorAll('.sticky-text');

stickit.forEach(stickysection => {
    const rosepoem = gsap.timeline({
        scrollTrigger: {
            trigger: stickysection,
            // the element whose position in the normal document flow is used to calculate where the scrolltrigger starts
            start: 'bottom 80%',
            // when the bottom of the trigger hits 80% down from the top the viewport
            end: 'bottom center',
            // when the botton the trigger hits the center of the viewport
            markers: false,
            // show the gsap markers which help us see the scrolltrigger
            scrub: 1, 
            // the amount of time in seconds that the animation "catches up" if the user scrolls fast
        }
    });
    rosepoem.to(stickysection, {
        opacity: 0,
        yPercent: -30,
        xPercent: 50,
        rotate: 90,
    });
});




// hover effect for the last rose
const trigger = document.querySelector('.small');
const target = document.querySelector('.box4');

// how the rose will animate
const hoveranim = gsap.to(target, {
    scale: 2,
    rotate: 360,
    duration: 1,
    paused: true,
});

// the hover event
trigger.addEventListener('mouseenter', () => hoveranim.play());
trigger.addEventListener('mouseleave', () => hoveranim.reverse());