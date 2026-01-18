gsap.from("header *", {
  x:30,
  y:40,
  duration:1,
  delay:1,
  opacity:0,
  stagger: 0.5
})
gsap.from(".reservation-form",{
    opacity:0,
    x:-50,
    duration:3,
    delay:2,
    scrollTrigger:"reservation-form"
})
