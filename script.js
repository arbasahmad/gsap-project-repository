let tl = gsap.timeline();

tl.from(".front", {
    y: 1000,
    duration: 1,
    ease: "power3.out"
});
tl.from("#coffeec", {
    y: 800,
    duration: 1,
    scale:2,
    ease: "power3.out"
});
tl.from(".front h1", {
    y: 1000,
    duration: 1,
    ease: "power3.out"
});
tl.from("#coffeeb1", {
   y: 800,
    duration: 1,
    scale:2,
    ease: "power3.out"
});
tl.from("#coffeeb2", {
   y: 800,
    duration: 1,
    scale:2,
    ease: "power3.out"
});
tl.from("#coffeeb3", {
   y: 800,
    duration: 1,
    scale:2,
    ease: "power3.out"
});
tl.from("#coffeeb4", {
   y: 800,
    duration: 1,
    scale:2,
    ease: "power3.out"
});
tl.from("#coffeeb5", {
   y: 800,
    duration: 1,
    scale:2,
    ease: "power3.out"
});
let tl2=gsap.timeline({
    scrollTrigger:{
        trigger:"#about",
        scroller:"body",
        scrub:2,
        markers:true,
        start:"0% 90%",
        end:"50% 50%"

    }
});
tl2.to(".#coffeec", {
    left:105,
top:685,
scale:0.8
},"hi");
tl2.to("#coffeeb1",{
    left:755,
    top:253,
    scale:0.9,
    rotate:142,
},"hi")
t13.to("#coffeec",{
    top:1480,
    left:647,
    scale:0.9,

}"hi");
