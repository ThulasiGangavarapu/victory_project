gsap.from("header *", {
  x:30,
  y:40,
  duration:1,
  delay:1,
  opacity:0,
  stagger: 0.5
})
// gsap.from(".cook-img",{
//     opacity:0,
//     x:50,
//     duration:3,
//     delay:2,
//     scrollTrigger:".cook-img"
// })
// gsap.from(".cook-img img",{
//     opacity:0,
//     x:-50,
//     duration:3,
//     delay:2,
//     scrollTrigger:".cook-img img "
// })

gsap.from(".reservation-form",{
    opacity:0,
    x:-50,
    duration:3,
    delay:1,
    scrollTrigger:".reservation-form"
})
