const images = document.querySelectorAll(".lazy"); //створюю нові картинки

const observer = new IntersectionObserver((entries, observer) => { // створюю observer
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src; //підставляю настоящее зображення

            img.onload = () => { //коли загрузилась картинка => показую
                img.classList.add("show");
            };

            observer.unobserve(img); //перестаю слідкувати
        }
    });

}, {
    threshold: 0.5
})

images.forEach(img => observer.observe(img)) //запускаю для кожної картинки