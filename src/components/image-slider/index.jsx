import { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import axios from "axios";
import './styles.css';

export default function ImageSlider({ url, limit = 5, page = 1 }) {
    const [loading, setLoading] = useState(null);
    const [images, setImages] = useState([]);
    const [buttonIndex, setButtonIndex] = useState(0);
    const [slideIndex, setSlideIndex] = useState(0);





    function handlePreviousSlide() {
        setSlideIndex((prevIndex) => {
            if (prevIndex === 0) {
                return images.length - 1;
            }
            else {
                return prevIndex - 1;
            }
        })

    }


    function handleNextSlide() {
        setSlideIndex((prevIndex) => {
            if (prevIndex === images.length - 1) {
                return 0;
            }
            return prevIndex + 1;
        })
    }
    async function fetchImages() {
        try {
            setLoading(true)
            const response = await axios.get(url, {
                params: {
                    limit,
                    page
                }
            })
            setImages(response.data)
        }

        catch (error) {

        }
        setLoading(false)
    }

    useEffect(() => {
        if (url) {
            fetchImages()
        }
    }, [url])

    return (
        <div className="container">
            <BsArrowLeftCircleFill className="arrow arrow-left" onClick={() => handlePreviousSlide()} />
            {
                images[slideIndex] ?


                    <img
                        key={images[slideIndex].id}
                        src={images[slideIndex].download_url} alt={images[slideIndex].download_url}
                        className={'current-image'} />

                    : <div>No images to show</div>
            }
            <BsArrowRightCircleFill onClick={() => handleNextSlide()} className="arrow arrow-right" />
            <span className="circle-indicator">
                {

                    images && images.length ?
                        images.map((imagesItem, index) => {
                            return (
                                <button key={index} className={slideIndex === index ? 'current-indicator' : 'current-indicator current-indicator-inactive'} onClick={() => setSlideIndex(index)}></button>
                            )
                        })
                        : null
                }
            </span>
        </div>

    )

}