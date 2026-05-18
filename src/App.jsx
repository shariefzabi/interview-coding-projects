import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Accordion } from './components/accordion'
import RandomColor from './components/random-color'
import StarRating from './components/star-rating'
import ImageSlider from './components/image-slider'
import LoadMoreData from './components/load-more-data'
import treeViewData from './components/tree-view/data'
import TreeView from './components/tree-view/TreeViewComp'
function App() {
  const [count, setCount] = useState(0)
  const url = 'https://picsum.photos/v2/list'
  const loadMoreDataUrl = 'https://dummyjson.com/products'


  return (
    // <Accordion></Accordion>
    // <RandomColor />
    // <StarRating noOfStars={5} ></StarRating>
    // <ImageSlider url={url} limit={'10'} page={'1'}></ImageSlider>
    // <LoadMoreData url={loadMoreDataUrl} limit={10} />
    <TreeView data={treeViewData} />
  );
}

export default App
