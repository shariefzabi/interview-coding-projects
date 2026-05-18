import { useState } from "react"
import TreeList from "./TreeList"

export default function TreeComp({ data }) {
    const [enableChildren, setEnableChildren] = useState(false)

    return (
        <>
            <li>
                <span className="flex-box">
                    {data.label}
                    {data.children && data.children.length ? <button className="expand-collapse-button" onClick={() => setEnableChildren(!enableChildren)}>
                        <span className="top-button"> {enableChildren ? '-' : '+'}</span>
                    </button> : null
                    }
                </span>

                {enableChildren && data.children && data.children.length > 0 && <TreeList dataSource={data.children} />}
            </li>

        </>
    )


}