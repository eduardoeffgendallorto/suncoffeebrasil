document.addEventListener("DOMContentLoaded", () => {
    // Animação de respiração contínua na "Aura" do café (simula calor)
    gsap.to('.coffee-ambient-glow', {
        opacity: 0.7,
        scale: 1.05,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut" // Transição extremamente suave
    });

    const btnCoffee = document.querySelector("#btnCoffeeCta");
    const shine = document.querySelector(".amber-shine");

    // Efeito de reflexo de cobre passando quando o mouse entra
    btnCoffee.addEventListener("mouseenter", () => {
        gsap.fromTo(shine, 
            { left: '-100%' }, 
            { left: '200%', duration: 1.2, ease: "power2.out" }
        );
    });
});