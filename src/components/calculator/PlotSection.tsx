"use client";

import { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Brush,
} from "recharts";
import { useLang } from "@/components/lang-provider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

const formatNumber = (value: number | string) => {
  if (typeof value === 'number') {
    return value.toFixed(2);
  }
  return value;
};

const formatInteger = (value: number | string) => {
  if (typeof value === 'number') {
    return value.toFixed(0);
  }
  return value;
};

const formatPower = (value: number | string) => {
  if (typeof value === 'number') {
    return value.toFixed(4);
  }
  return value;
}

const axisStyle = { stroke: "var(--input)", tick: { fill: "var(--muted-foreground)", fontSize: 13 } };

interface PlotPoint {
  [key: string]: number | null;
}

type PlotSectionProps = {
  plotData: PlotPoint[];
  xAxisVar: string;
  onXAxisVarChange: (value: string) => void;
  xAxisMin: number;
  onXAxisMinChange: (value: number) => void;
  xAxisMax: number;
  onXAxisMaxChange: (value: number) => void;
  yAxisLabel?: string;
  yAxisVars: string[];
  lineColors: { [key: string]: string };
  xAxisOptions: { value: string; label: string }[];
  isInteractive?: boolean;
  showControls?: boolean;
};

export function PlotSection({
  plotData,
  xAxisVar,
  onXAxisVarChange,
  xAxisMin,
  onXAxisMinChange,
  xAxisMax,
  onXAxisMaxChange,
  yAxisLabel,
  yAxisVars,
  lineColors,
  xAxisOptions,
  isInteractive = true,
  showControls = true,
}: PlotSectionProps) {
  const { t } = useLang();

  const yAxisFormatter = yAxisLabel?.toLowerCase().includes('power') ? formatPower : formatInteger;

  const renderLabel = (label: string) => {
    const parts = label.split(/(\(.*?\))/);
    return parts.map((part, index) => {
      if (part.startsWith('(') && part.endsWith(')')) {
        return (
          <span key={index}>
            {'('}
            <InlineMath math={part.slice(1, -1)} />
            {')'}
          </span>
        );
      }
      return part;
    });
  };

  const [localMin, setLocalMin] = useState(Number(xAxisMin.toFixed(4)));
  const [localMax, setLocalMax] = useState(Number(xAxisMax.toFixed(4)));
  const [zoomedDomain, setZoomedDomain] = useState({ min: xAxisMin, max: xAxisMax });

  useEffect(() => {
    setLocalMin(Number(xAxisMin.toFixed(4)));
    setLocalMax(Number(xAxisMax.toFixed(4)));
    setZoomedDomain({ min: xAxisMin, max: xAxisMax });
  }, [xAxisMin, xAxisMax, plotData]);

  const filteredData = useMemo(() => {
    if (!plotData || plotData.length === 0) return [];
    return plotData.filter(d => {
      const xValue = d[xAxisVar];
      return typeof xValue === 'number' && xValue >= xAxisMin && xValue <= xAxisMax;
    });
  }, [plotData, xAxisVar, xAxisMin, xAxisMax]);

  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm">
        <p className="font-medium">{yAxisLabel && t(yAxisLabel)}</p>
        <ul className="flex flex-wrap gap-x-4">
          {yAxisVars.map((yVar) => (
            <li key={yVar} className="flex items-center gap-2">
              <span className="h-0.5 w-4" style={{ backgroundColor: lineColors[yVar] }} />
              {yVar}
            </li>
          ))}
        </ul>
      </div>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={filteredData}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey={xAxisVar}
            type="number"
            domain={[zoomedDomain.min, zoomedDomain.max]}
            tickFormatter={formatNumber}
            // label={{ value: xAxisOptions.find(opt => opt.value === xAxisVar)?.label, position: 'insideBottom', offset: -10 }}
            allowDataOverflow
            {...axisStyle}
          />
          <YAxis
            width="auto"
            tickFormatter={yAxisFormatter}
            {...axisStyle}
          />
          <Tooltip
            formatter={yAxisFormatter}
            labelFormatter={formatNumber as (value: number | string) => string}
            contentStyle={{ borderColor: "var(--input)", borderRadius: 4, fontSize: "0.875rem" }}
            itemStyle={{ color: "var(--foreground)", padding: 0 }}
          />
          {yAxisVars.map((yVar, index) => (
            <Line
              key={index}
              type="monotone"
              dataKey={yVar}
              stroke={lineColors[yVar]}
              dot={false}
              strokeWidth={2}
            />
          ))}
          {isInteractive && filteredData.length > 0 && (
            <Brush
              dataKey={xAxisVar}
              height={30}
              stroke="var(--primary)"
              fill="var(--accent)"
              tickFormatter={formatNumber}
              onChange={(e) => {
                if (e.startIndex !== undefined && e.endIndex !== undefined) {
                  const startValue = filteredData[e.startIndex]?.[xAxisVar];
                  const endValue = filteredData[e.endIndex]?.[xAxisVar];
                  if (typeof startValue === 'number' && typeof endValue === 'number') {
                    setZoomedDomain({ min: startValue, max: endValue });
                  }
                }
              }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
      {showControls && (
        <div className="mt-4 grid grid-cols-2 items-end gap-3 sm:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 space-y-1 sm:col-span-1">
            <Label htmlFor="x-axis-var">{t("X-Axis Variable")}</Label>
            <Select value={xAxisVar} onValueChange={onXAxisVarChange}>
              <SelectTrigger id="x-axis-var" className="w-full">
                <SelectValue placeholder={t("Select X-axis variable")} />
              </SelectTrigger>
              <SelectContent>
                {xAxisOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>{renderLabel(t(option.label))}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="x-axis-min">{t("Min")}</Label>
            <Input
              id="x-axis-min"
              type="number"
              value={localMin}
              onChange={(e) => setLocalMin(Number(e.target.value))}
              onBlur={() => onXAxisMinChange(localMin)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="x-axis-max">{t("Max")}</Label>
            <Input
              id="x-axis-max"
              type="number"
              value={localMax}
              onChange={(e) => setLocalMax(Number(e.target.value))}
              onBlur={() => onXAxisMaxChange(localMax)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
