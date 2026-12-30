import { useContext } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
} from "recharts";
import { BookContex } from "../contex/BookContex";

const COLORS = ["#0085F7", "#00C49F", "#FBB829", "#FD8042", "#FB0000"];
const colorAt = (index) => COLORS[index % COLORS.length];

function Cone({ x, y, width, height, index }) {
  const base = y + height;
  const mid = x + width / 2;
  const d = `M${x},${base}
    C${x + width / 3},${base} ${mid},${y + height / 3} ${mid},${y}
    C${mid},${y + height / 3} ${x + (2 * width) / 3},${base} ${x + width},${base}Z`;
  return <path d={d} fill={colorAt(index)} />;
}

function ValueLabel({ x, y, width, value, index }) {
  return (
    <text
      x={x + width / 2}
      y={y - 10}
      textAnchor="middle"
      fill={colorAt(index)}
      fontWeight={600}
    >
      {value}
    </text>
  );
}

// Wraps long book names onto several lines
function BookTick({ x, y, payload }) {
  const lines = [];
  for (const word of String(payload.value).split(" ")) {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= 13)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return (
    <text x={x} y={y} textAnchor="middle" fill="#888" fontSize={13}>
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 12 : 16}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

const BookConeChart = () => {
  const { readLists = [] } = useContext(BookContex);

  if (readLists.length === 0) {
    return (
      <div className="flex items-center justify-center h-[40vh] bg-base-100">
        <p className="text-3xl text-center font-semibold">
          No books you read yet.
        </p>
      </div>
    );
  }

  const max = Math.max(...readLists.map((book) => book.totalPages));
  const step = Math.ceil(max / 20) * 5 || 5;
  const ticks = [0, 1, 2, 3, 4].map((i) => i * step);

  return (
    <div
      style={{
        width: "100%",
        overflowX: "auto",
        background: "#F8F8F8",
        borderRadius: 24,
      }}
    >
      <div style={{ minWidth: readLists.length * 110 }}>
        <ResponsiveContainer width="100%" height={560}>
          <BarChart
            data={readLists}
            margin={{ top: 30, right: 20, bottom: 10, left: 10 }}
            barCategoryGap="12%"
          >
            <CartesianGrid stroke="#ddd" strokeDasharray="5 5" />
            <XAxis
              dataKey="bookName"
              axisLine={false}
              tickLine={false}
              interval={0}
              height={70}
              tick={<BookTick />}
            />
            <YAxis
              domain={[0, ticks[4]]}
              ticks={ticks}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#888" }}
            />
            <Bar
              dataKey="totalPages"
              shape={<Cone />}
              isAnimationActive={false}
            >
              <LabelList dataKey="totalPages" content={<ValueLabel />} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BookConeChart;
