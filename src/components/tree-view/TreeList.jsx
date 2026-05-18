import TreeComp from "./TreeComp"

export default function TreeList({ dataSource }) {
    return (
        <ul>
            {
                dataSource.map((item) => {
                    return <TreeComp data={item} />
                })
            }
        </ul>

    )
}