function first(){
    var tl = gsap.timeline();

tl.from("nav h1",{
    y:-20,
     opacity: 0,
    duration: 0.3,
    delay:1
})
tl.from(".navinfos a",{
      y:-20,
     opacity: 0,
    duration: 0.3,
    stagger:0.3
})
tl.from(".navinfos button",{
      y:-20,
     opacity: 0,
    duration: 0.3,
    stagger:0.3
})
tl.from(".centerpart1 h6",{
      y:-20,
     opacity: 0,
    duration: 0.3,
})
tl.from(".centerpart1 h2",{
     x:-20,
     opacity:0,
      duration: 0.3,
})
tl.from(".centerpart1 p",{
     x:-20,
     opacity:0,
      duration: 0.3,
})
tl.from(".centerpart1 button",{
     x:-20,
     opacity:0,
      duration: 0.3,
})
tl.from(".centerpart2 img",{
     x:20,
     opacity:0,
      duration: 0.3,
})
}

function second(){
    var tl2 = gsap.timeline({
     scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start:"top 50%",
        end:"top 0",
       
    }
});

tl2.from(".center2part1 img",{
    y:-20,

    stagger:0.5,
    opacity:0, 
    delay:0.5,
    
})
tl2.from(".center2part2 h6",{
    y:-20,
    duration:0.3,
    opacity:0, 
})
tl2.from(".center2part2 h1",{
    y:-20,
    duration:0.3,
    opacity:0, 
})
tl2.from(".center2part2 p",{
    y:-20,
    duration:0.3,
    opacity:0, 
})
tl2.from(".center2part2 button",{
    y:-20,
    duration:0.3,
    opacity:0, 
})

}
first();
second();