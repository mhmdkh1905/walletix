import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styles from "./IncomeExpensesChart.module.css";
import type { MonthlyChartPoint } from "../../../services";

interface TooltipPayloadItem {
  dataKey: string;
  color: string;
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipLabel}>{label}</p>
      {payload.map((p) => (
        <p
          key={p.dataKey}
          style={{ color: p.color, margin: "2px 0", fontSize: 13 }}
        >
          {p.dataKey === "income" ? "Income" : "Expenses"}: $
          {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

interface Props {
  data: MonthlyChartPoint[];
}

export default function IncomeExpensesChart({ data }: Props) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Income vs Expenses</h2>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5eead4" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#5eead4" stopOpacity={0.03} />
            </linearGradient>
            <linearGradient id="expensesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#f3f4f6"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => (v === 0 ? "0" : `${v}`)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="income"
            stroke="#2dd4bf"
            strokeWidth={2.5}
            fill="url(#incomeGrad)"
            dot={false}
            activeDot={{ r: 4, fill: "#2dd4bf" }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#818cf8"
            strokeWidth={2}
            fill="url(#expensesGrad)"
            dot={false}
            activeDot={{ r: 4, fill: "#818cf8" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
