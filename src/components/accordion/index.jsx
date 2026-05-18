import React from "react";
import "./styles.css";
import data from "./data"
export function Accordion() {
    const [selectedItems, setselectedItems] = React.useState([]);
    const [multiSeletion, setmultiSeletion] = React.useState(false);

    function handleselectedItems(id) {
        // if already expanded accordion is selected
        if (selectedItems.includes(id)) {
            if (multiSeletion) {
                const filteredItems = selectedItems.filter((eachId) => eachId !== id)
                setselectedItems(filteredItems)
            }
            else {
                setselectedItems([])
            }


        }
        //if a new accordion is selected
        else {
            if (multiSeletion) {
                setselectedItems((prev) => [...prev, id])

            }
            else {
                setselectedItems([id])
            }

        }



    }
    return (
        <div className='accordion'>
            <div className='wrapper'>
                <div className="container">
                    <div className="multi-selection-button" onClick={() => setmultiSeletion((prev) => !prev)}>{multiSeletion ? 'Multi-selection enabled' : 'Multi-selection disabled'}</div>
                    <div className="accordion">
                        {
                            data && data.length ?
                                <div>
                                    {
                                        data.map((eachRec) => {
                                            return (

                                                <div
                                                    key={(() => {
                                                        return eachRec.id;
                                                    })()}
                                                    className="item"
                                                >
                                                    <div className="title" onClick={() => handleselectedItems(eachRec.id)}>
                                                        <h3>{eachRec.question}</h3>
                                                        <span>+</span>
                                                    </div>
                                                    {selectedItems.includes(eachRec.id) ?
                                                        <div className='content'>{eachRec.answer}</div>
                                                        : null}
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                :
                                <p>No data available</p>
                        }
                    </div>
                </div>
            </div>
        </div>
    )

}