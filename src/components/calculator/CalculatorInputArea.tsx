"use client";

import { useLang } from "@/components/lang-provider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

type InputField = {
  name: string;
  label: string;
  type: 'number' | 'text';
  solve?: 'power' | 'sampleSize';
};

type CalculatorInputAreaProps = {
  params: { [key: string]: string | number | null };
  onParamsChange: (params: { [key: string]: string | number | null }) => void;
  solveFor: string;
  onSolveForChange: (value: string) => void;
  onCalculate: () => void;
  errors: { [key: string]: string | undefined };
  inputFields: InputField[];
  solveForOptions?: { value: string; label: string }[];
};

const defaultSolveForOptions = [
  { value: 'sampleSize', label: 'Sample Size' },
  { value: 'power', label: 'Power' },
];

export function CalculatorInputArea({ 
  params, 
  onParamsChange, 
  solveFor, 
  onSolveForChange, 
  onCalculate, 
  errors, 
  inputFields,
  solveForOptions = defaultSolveForOptions
}: CalculatorInputAreaProps) {
  const { t } = useLang();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const field = inputFields.find(f => f.name === id);
    
    let processedValue: string | number | null = value;
    if (value === '') {
      processedValue = null;
    } else if (field?.type === 'number') {
      processedValue = Number(value);
    }

    onParamsChange({ ...params, [id]: processedValue });
  };

  const handleCopyToClipboard = (value: string | number | null) => {
    if (value != null) {
      navigator.clipboard.writeText(String(value));
      // You can add a toast notification here to provide feedback.
      // For example: alert('Copied!');
    }
  };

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

  return (
    <div className="space-y-4">
      <div>
        <Label id="solve-for">{t("Solve for")}</Label>
        <RadioGroup value={solveFor} onValueChange={onSolveForChange} aria-labelledby="solve-for" className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
          {solveForOptions.map(option => (
            <div key={option.value} className="flex items-center gap-2">
              <RadioGroupItem value={option.value} id={option.value} />
              <Label htmlFor={option.value} className="cursor-pointer text-base font-normal">{t(option.label)}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      {inputFields.map(field => {
        const isDisabled = (solveFor === 'power' && field.solve === 'power') || (solveFor !== 'power' && field.solve === 'sampleSize');
        const isAlphaField = field.name === 'alpha'
        const error = errors[field.name];
        return (
          <div key={field.name} className="space-y-1">
            <Label htmlFor={field.name}>{renderLabel(t(field.label))}</Label>
            <div
              onClick={() => {
                if (isDisabled) {
                  handleCopyToClipboard(params[field.name]);
                }
              }}
              className={isDisabled ? "cursor-pointer" : ""}
              title={isDisabled ? t("Click to copy") : ""}
            >
              <Input
                id={field.name}
                type={field.type}
                value={params[field.name] ?? ''}
                onChange={handleChange}
                disabled={isDisabled}
                className={isDisabled ? "pointer-events-none border-primary bg-accent font-bold text-accent-foreground disabled:opacity-100" : ""}
                {...(isAlphaField && { step: "0.01", min: "0", max: "1" })}
              />
            </div>
            {error && <p className="mt-1 border-l-3 border-destructive px-3 text-sm text-destructive">{t(error)}</p>}
          {/* after alpha field, add a divider */}
          {isAlphaField && <hr className="mt-4" />}
          </div>
        );
      })}

      <Button onClick={onCalculate} className="w-full">
        {t("Calculate")}
      </Button>
    </div>
  );
}
