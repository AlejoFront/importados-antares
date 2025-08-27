import { useState, FC } from 'react';
import { Image, Item } from 'shared/components';
import './imageSliders.component.scss'
interface ImageSliderProps {
    images: string[];
}

export const ImageSliders: FC<ImageSliderProps> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handleThumbnailClick = (index: number) => {
        setCurrentIndex(index);
    };
    return (
        <div className="slider">
            <section className="slider-main">
                <Item className="slider-btn left fas fa-arrow-left" handleClick={handlePrev} />
                <Image
                    src={images[currentIndex]}
                    alt={`slide-${currentIndex}`}
                    classNameFigure='slider-figure'
                    classNameImg="slider-image"
                />
                <Item className="slider-btn right fas fa-arrow-right" handleClick={handleNext} />
            </section>

            <span className="slider-indicator">
                {currentIndex + 1}/{images.length}
            </span>

            <section className="slider-thumbnails">
                {images.map((img, index) => (
                    <Image
                        key={index}
                        src={img}
                        alt={`thumb-${index}`}
                        classNameFigure='thumbnail--figure'
                        classNameImg={`thumbnail--img thumbnail ${currentIndex === index ? "active" : ""
                            }`}
                        onClick={() => handleThumbnailClick(index)}
                    />
                ))}
            </section>
        </div>
    )
}

export default ImageSliders