import { useState } from "react";
import { FaStar } from "react-icons/fa";
import './styles.css';

export default function StarRating({ noOfStars }) {
    const [hoverStar, setHoverStar] = useState(null);
    const [rating, setRating] = useState(null);

    function hadleMouseEnter(index) {
        setHoverStar(index);

    }

    function handleClick(index) {
        setRating(index);
    }

    function handleMouseLeave() {
        setHoverStar(rating);
    }
    return (
        <div className="star-rating">{
            [...Array(noOfStars)].map((rec, index) => {
                index += 1;
                return < FaStar
                    className={(() => {
                        const indexInfo = index <=
                         (hoverStar || rating) ? "active-star" : "star"
                        return indexInfo;
                    })()}
                    style={40}
                    onMouseEnter={() => hadleMouseEnter(index)}
                    onMouseLeave={() => handleMouseLeave()}
                    onClick={() => handleClick(index)}
                    key={index}

                />
            })

        }

        </div>
    )
}