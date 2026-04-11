import './App.css'
import {data} from "./data"
import {scaleLinear, scaleBand} from "d3"

function App() {

  const width = 650;
  const height = 360;

  const names = [...new Set(data.map((d) => d.name))];

  // These 2 lines compute the ticks, but there is no need for it; we can get it from ScaleLinear
  const maxdata = Math.max(...data.map((item) => item.count));
  const ticksarray = Array.from({ length: maxdata / 5 + 2 }, (_, i) => i * 5);

  const xscale = scaleLinear()
    .domain([0,55])
    .range([0,width]);
  
  const yscale = scaleBand()
    .domain(names)
    .range([height,0])
    .padding(0.4);
    // Il existe en fait .paddingInner et .paddingOuter.

  const bars = data.map((d, i) => (
    <g>
      {" "}
      {/* the key={i} can actually go here only once: <g key={i}>*/}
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
        dominantBaseline="middle"
      >
        {d.name}
      </text>
    </g>
  ));

  const grid = ticksarray.map((
    t,
    i //here, instead of ticksarray.map((t,i)), use xscale.ticks(10).slice(1).map((count,i))
  ) => (
    <g>
      {" "}
      {/* key={i} can go here inside the brackets of g*/}
      <line
        key={i}
        x1={xscale(t)}
        x2={xscale(t)}
        y1={yscale(data[data.length - 1].name) - yscale.bandwidth() / 10} // could simply use {height} if I'd used .paddingOuter in yscale
        y2={yscale(data[0].name) + yscale.bandwidth() + yscale.bandwidth() / 10} // could simply use {0} if I'd used .paddingOuter in yscale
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
      <svg width={width} height={height} style={{ overflow: 'visible' }} > 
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
