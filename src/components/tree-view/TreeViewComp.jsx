import { useEffect } from "react";
import TreeList from "./TreeList";
import data from "./data";
import './styles.css';

export default function TreeView({ data }) {
    return (
        <div className="tree-view-container">
            {data && data.length > 0 ? <TreeList dataSource={data}></TreeList> : <p>No data available</p>}
        </div>
    );

}