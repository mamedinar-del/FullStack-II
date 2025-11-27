import { useState, useEffect } from 'react';

const HeroCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const slides = [
        {
            id: 1,
            image: "src/assets/img/slide1 (1920 x 600 mm).svg",
        },
        {
            id: 2,
            image: "src/assets/img/slide2 (1920 x 600 mm).svg",
        },
        {
            id: 3,
            image: "src/assets/img/slide3 (1920 x 600 mm).svg",
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="hero-carousel">
            <div 
                className="carousel-track" 
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div className="carousel-slide" key={slide.id}>
                        <img src={slide.image} alt={slide.title} />
                        <div className="carousel-caption">
                            <h2>{slide.title}</h2>
                            <p>{slide.desc}</p>
                            {slide.buttonText && <button>{slide.buttonText}</button>}
                        </div>
                    </div>
                ))}
            </div>
            <button className="carousel-btn btn-prev" onClick={prevSlide}>&#10094;</button>
            <button className="carousel-btn btn-next" onClick={nextSlide}>&#10095;</button>
        </section>
    );
};

export default HeroCarousel;