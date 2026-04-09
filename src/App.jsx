import './App.css'
import {data} from "./data"
import {scaleLinear, scaleBand} from "d3"

function App() {

  const width = 650;
  const height = 360;

  const names = [...new Set(data.map((d) => d.name))];

  const maxdata = Math.max(...data.map((item) => item.count));
  const ticksarray = Array.from({ length: maxdata / 5 + 2 }, (_, i) => i * 5);

  const xscale = scaleLinear()
    .domain([0,55])
    .range([0,width]);
  
  const yscale = scaleBand()
    .domain(names)
    .range([height,0])
    .padding(0.4);

  const bars = data.map((d, i) => (
    <g>
      <rect
        key={i}
        x={0}
        y={yscale(d.name)}
        height={yscale.bandwidth()}
        width={xscale(d.count)}
        fill="#076fa2"
      />
      <text
        key={i}
        x={d.count > 8 ? 5 : xscale(d.count) + 5}
        y={yscale(d.name) + yscale.bandwidth() / 2}
        fill={d.count > 8 ? "white" : "#076fa2"}
        fontSize={14}
      >
        {d.name}
      </text>
    </g>
  ));

  const grid = ticksarray.map((t, i) => (
    <g>
      <line
        key={i}
        x1={xscale(t)}
        x2={xscale(t)}
        y1={yscale(data[data.length - 1].name) - yscale.bandwidth() / 10}
        y2={yscale(data[0].name) + yscale.bandwidth() + yscale.bandwidth() / 10}
        stroke={t === 0 ? "grey" : "lightgrey"}
      />
      <text
        key={i}
        x={xscale(t)}
        y={0}
        fill="grey"
        fontSize={12}
        textAnchor="middle"
        alignmentBaseline="central"
      >
        {t}
      </text>
    </g>
  ));

  return (
    <>
      <div
        style={{ width: width - 40, height: "1px", backgroundColor: "red" }}
      ></div>
      <div style={{ width: 36, height: "9px", backgroundColor: "red" }}></div>
      <div>
        <p style={{ fontWeight: "bolder", fontSize: 20, marginTop: 2 }}>
          {" "}
          Escape artists{" "}
        </p>
        <p style={{ marginBottom: 25, marginTop: -13 }}>
          {" "}
          Number of laboratory-acquired infections, 1970-2021{" "}
        </p>
      </div>
      <svg width={width} height={height} overflow="visible">
        {grid}
        {bars}
      </svg>
      <div style={{ fontSize: 12, color: "grey" }}>
        <p style={{ marginTop: -20 }}>
          Sources: Laboratory-Acquired Infection Database; American Biological
          Safety Association
        </p>
        <p style={{ marginTop: -18 }}> The Economist </p>
      </div>
    </>
  );
}

export default App
