const pestanaFaq = document.querySelectorAll(".faq__item");
const preguntasFaq = document.querySelectorAll(".faq__pregunta");

preguntasFaq.forEach((pregunta, i) => {
    pregunta.addEventListener("click", () => {
        pestanaFaq[i].classList.toggle("faq__item--activo");
    });
});
