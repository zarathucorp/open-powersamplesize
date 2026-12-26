"use client";

import { useState, useEffect, useCallback } from "react";
import { jStat } from "jstat";
import { CalculatorInputArea } from "@/components/calculator/CalculatorInputArea";
import { PlotSection } from "@/components/calculator/PlotSection";
import { plotColors } from "@/lib/plot-colors";
import { useLang } from "@/components/lang-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// TODO: 계산기에 필요한 파라미터를 정의하세요.
type CalcParams = {
    alpha: number;
    power: string | null;
    sampleSize: number | null;
    meanA: number;
    meanB: number;
    stdDevA: number;
    stdDevB: number;
    kappa: number;
    tau: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    meanA?: string;
    meanB?: string;
    stdDevA?: string;
    stdDevB?: string;
    kappa?: string;
    tau?: string;
};

// TODO: 계산기 페이지에 맞게 컴포넌트 이름을 변경하세요.
export default function OneWayAnovaPairwise1Sided({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    // TODO: 초기 파라미터 값을 설정하세요.
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000",
        sampleSize: 85,
        alpha: 0.05,
        meanA: 132.86,
        meanB: 127.44,
        stdDevA: 15.34,
        stdDevB: 18.23,
        kappa: 2,
        tau: 1,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("meanA"); // TODO: 기본 x축 변수를 설정하세요.
    const [xAxisMin, setXAxisMin] = useState<number>(0); // Default
    const [xAxisMax, setXAxisMax] = useState<number>(0); // Default
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(() => {
        const { meanA, meanB, stdDevA, stdDevB, kappa, tau } = params;
        if (xAxisVar === 'meanA') {
            setXAxisMin(meanA * 0.8);
            setXAxisMax(meanA * 1.2);
        } else if (xAxisVar === 'meanB') {
            setXAxisMin(meanB * 0.8);
            setXAxisMax(meanB * 1.2);
        } else if (xAxisVar === 'stdDevA') {
            setXAxisMin(stdDevA * 0.5);
            setXAxisMax(stdDevA * 1.5);
        } else if (xAxisVar === 'stdDevB') {
            setXAxisMin(stdDevB * 0.5);
            setXAxisMax(stdDevB * 1.5);
        } else if (xAxisVar === 'kappa') {
            setXAxisMin(Math.max(0.1, kappa * 0.5));
            setXAxisMax(kappa * 1.5);
        } else if (xAxisVar === 'tau') {
            setXAxisMin(Math.max(1, tau * 0.5));
            setXAxisMax(tau * 1.5);
        }
    }, [xAxisVar, params]);

    const validate = () => {
        const newErrors: ValidationErrors = {};
        if (params.power) {
            const powerValue = parseFloat(params.power);
            if (powerValue <= 0 || powerValue >= 1) {
                newErrors.power = "Power must be between 0 and 1.";
            }
        }
        if (params.meanA <= 0) newErrors.meanA = "Mean of Group A must be > 0";
        if (params.meanB <= 0) newErrors.meanB = "Mean of Group B must be > 0";
        if (params.stdDevA <= 0) newErrors.stdDevA = "Std Dev of Group A must be > 0";
        if (params.stdDevB <= 0) newErrors.stdDevB = "Std Dev of Group B must be > 0";
        if (params.kappa <= 0) newErrors.kappa = "Matching Ratio must be > 0";
        if (params.tau < 1) newErrors.tau = "Number of Comparisons must be >= 1";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const updatePlotData = useCallback(() => {
        const { alpha, power, meanA, meanB, stdDevA, stdDevB, kappa, tau } = params;
        const data = [];

        const powerValue = power ? parseFloat(power) : null;
        const powerScenarios: { name: string, value: number }[] = [];
        const newColors: { [key: string]: string } = {};

        if (powerValue && powerValue > 0 && powerValue < 1) {
            const powerName = `${(powerValue * 100).toFixed(2)}%`;
            powerScenarios.push({ name: powerName, value: powerValue });
        }

        [0.9, 0.7].forEach(val => {
            if (powerScenarios.length < 3 && !powerScenarios.some(s => s.value === val)) {
                powerScenarios.push({ name: `${(val * 100).toFixed(2)}%`, value: val });
            }
        });

        // Calculate으로 생성된 power는 항상 첫 번째 색상을 사용합니다.
        powerScenarios.forEach((scenario, i) => {
            newColors[scenario.name] = plotColors[i % plotColors.length];
        });

        setYAxisVars(powerScenarios.map(s => s.name));
        setLineColors(newColors);

        for (let i = 0; i < 100; i++) {
            const x = xAxisMin + (xAxisMax - xAxisMin) * (i / 99);
            const point: PlotDataPoint = { [xAxisVar]: x };
            
            powerScenarios.forEach(scenario => {
                let sampleSize: number | null = null;
                
                let currentMeanA = meanA;
                let currentMeanB = meanB;
                let currentStdDevA = stdDevA;
                let currentStdDevB = stdDevB;
                let currentKappa = kappa;
                let currentTau = tau;

                if (xAxisVar === 'meanA') currentMeanA = x;
                if (xAxisVar === 'meanB') currentMeanB = x;
                if (xAxisVar === 'stdDevA') currentStdDevA = x;
                if (xAxisVar === 'stdDevB') currentStdDevB = x;
                if (xAxisVar === 'kappa') currentKappa = x;
                if (xAxisVar === 'tau') currentTau = x;
                
                const z_alpha = jStat.normal.inv(1 - alpha / currentTau, 0, 1);
                const z_beta = jStat.normal.inv(scenario.value, 0, 1);

                if (currentMeanA !== currentMeanB) {
                    const numerator = (Math.pow(currentStdDevA, 2) + Math.pow(currentStdDevB, 2) / currentKappa) * Math.pow(z_alpha + z_beta, 2);
                    const denominator = Math.pow(currentMeanA - currentMeanB, 2);
                    const calculatedN = numerator / denominator;
                    sampleSize = Math.ceil(calculatedN);
                }
                
                point[scenario.name] = sampleSize && sampleSize > 0 ? sampleSize : null;
            });
            data.push(point);
        }
        setPlotData(data);
    }, [params, xAxisMin, xAxisMax, xAxisVar]);

    const handleCalculate = () => {
        if (!validate()) return;

        const { alpha, power, sampleSize, meanA, meanB, stdDevA, stdDevB, kappa, tau } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const z_alpha = jStat.normal.inv(1 - alpha / tau, 0, 1);
                const term1 = Math.abs(meanA - meanB) / Math.sqrt((Math.pow(stdDevA, 2) + Math.pow(stdDevB, 2) / kappa));
                const term2 = Math.sqrt(sampleSize);
                const calculatedPower = jStat.normal.cdf(term1 * term2 - z_alpha, 0, 1);
                const formattedPower = calculatedPower.toFixed(4);
                if (params.power !== formattedPower) {
                    setParams(p => ({ ...p, power: formattedPower }));
                }
            } else {
                setParams(p => ({...p, power: null}));
            }
        } else { // solveFor === 'sampleSize'
            const powerValue = power ? parseFloat(power) : null;
            if (powerValue && powerValue > 0 && powerValue < 1) {
                const z_alpha = jStat.normal.inv(1 - alpha / tau, 0, 1);
                const z_beta = jStat.normal.inv(powerValue, 0, 1);
                const numerator = (Math.pow(stdDevA, 2) + Math.pow(stdDevB, 2) / kappa) * Math.pow(z_alpha + z_beta, 2);
                const denominator = Math.pow(meanA - meanB, 2);
                const calculatedSize = numerator / denominator;
                if (params.sampleSize !== calculatedSize) {
                    setParams(p => ({ ...p, sampleSize: Math.ceil(calculatedSize) }));
                }
            } else {
                setParams(p => ({...p, sampleSize: null}));
            }
        }
        updatePlotData();
    };

    useEffect(() => {
        updatePlotData();
    }, [updatePlotData]);

    const handleParamsChange = (newParams: { [key: string]: string | number | null }) => {
        setParams(prevParams => ({ ...prevParams, ...newParams }));
    };

    const inputFields = [
        { name: 'power', label: 'Power (1-β)', type: 'text' as const, solve: 'power' as const },
        { name: 'sampleSize', label: 'Sample Size (n_A)', type: 'number' as const, solve: 'sampleSize' as const },
        { name: 'alpha', label: 'Type I error rate (α)', type: 'number' as const },
        { name: 'meanA', label: 'Group A mean (μ_A)', type: 'number' as const },
        { name: 'meanB', label: 'Group B mean (μ_B)', type: 'number' as const },
        { name: 'stdDevA', label: 'Group A Standard Deviation (σ_A)', type: 'number' as const },
        { name: 'stdDevB', label: 'Group B Standard Deviation (σ_B)', type: 'number' as const },
        { name: 'kappa', label: 'Matching Ratio (κ=n_A/n_B)', type: 'number' as const },
        { name: 'tau', label: 'Number of Pairwise Comparisons (τ)', type: 'number' as const },
    ];

    const xAxisOptions = inputFields
        .filter(field => !['alpha', 'power', 'sampleSize'].includes(field.name))
        .map(field => ({ value: field.name, label: field.label }));

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 @3xl:grid-cols-[20rem_minmax(0,1fr)]">
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>{t("Inputs")}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CalculatorInputArea
                                params={params}
                                onParamsChange={handleParamsChange}
                                solveFor={solveFor}
                                onSolveForChange={setSolveFor}
                                onCalculate={handleCalculate}
                                errors={errors}
                                inputFields={inputFields}
                            />
                        </CardContent>
                    </Card>
                </div>
                <PlotSection
                    plotData={plotData}
                    xAxisVar={xAxisVar}
                    onXAxisVarChange={setXAxisVar}
                    xAxisMin={xAxisMin}
                    onXAxisMinChange={setXAxisMin}
                    xAxisMax={xAxisMax}
                    onXAxisMaxChange={setXAxisMax}
                    yAxisLabel="Sample Size (nA)" // TODO: Y축 레이블을 조정하세요.
                    yAxisVars={yAxisVars}
                    lineColors={lineColors}
                    xAxisOptions={xAxisOptions}
                />
            </div>

            <div>
                {children}
            </div>
        </div>
    );
}
