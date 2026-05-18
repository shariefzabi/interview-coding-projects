import axios from "axios";
import { useEffect, useState } from "react";
import './styles.css';

export default function LoadMoreData({ url, limit = 20 }) {
    const [loading, setLoading] = useState(null);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [disableLoading, setDisableLoading] = useState(false);


    async function fetchImages() {
        const response = await axios.get(url, {
            params: {
                limit,
                skip: (page - 1) * limit
            }

        });
        const product = response.data.products;
        if (product && product.length) {
            setData((prev) => [...prev, ...product]);
        }

        if (data.length === 100) {
            setDisableLoading(true);
        }

    }
    useEffect(() => {
        fetchImages()
    }, [page])

    return (
        <div className="load-more">
            <div className="load-more-container">
                {
                    data && data.length ?
                        data.map((eachRec) => {
                            return (
                                <div>
                                    <img src={eachRec.thumbnail} alt="" width={200} height={200} />
                                    <p>{eachRec.title}</p>
                                </div>

                            );

                        }) : <div>No data to show</div>
                }

            </div>

            <button disabled={disableLoading} onClick={() => setPage(prev => prev + 1)}>load more</button>

        </div>

    )

}





