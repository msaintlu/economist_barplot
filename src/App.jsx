import './App.css'
import {data} from "./data"
import {scaleLinear, scaleBand} from "d3"

function App() {

  const width = 500;
  const height = 300;

  const names = [...new Set(data.map((d) => d.name))];

  const xscale = scaleLinear()
    .domain([0,55])
    .range([0,width]);
  
  const yscale = scaleBand()
    .domain(names)
    .range([height,0])
    .padding(0.3);

  const barplot = data.map((d,i) => (
    <rect key={i} x={0} y={yscale(d.name)} height={yscale.bandwidth()} width={xscale(d.count)}/> 
  ))

  return (
    <>
      <h3>Escape artists</h3>
      <svg width={width} height={height}>
        {barplot};
      </svg> 
    </>
  )
}

export default App
