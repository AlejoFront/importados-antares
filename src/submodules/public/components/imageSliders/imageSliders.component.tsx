import { useState, FC } from 'react';
import { Image } from 'shared/components';
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import './imageSliders.component.scss'
interface ImageSliderProps {
    images: any[];
}

export const ImageSliders: FC<ImageSliderProps> = ({ images }) => {

    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) {
        return <div className="slider">No hay imágenes</div>;
    }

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
                <IoIosArrowBack className='slider-btn left' size={15} onClick={handlePrev} />
                <Image
                    src={images[currentIndex]}
                    alt={`slide-${currentIndex}`}
                    classNameFigure='slider-figure'
                    classNameImg="slider-image"
                    width='800'
                />
                <IoIosArrowForward className='slider-btn right' size={15} onClick={handleNext} />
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
                        width='800'

                    />
                ))}
            </section>
        </div>
    )
}

export default ImageSliders