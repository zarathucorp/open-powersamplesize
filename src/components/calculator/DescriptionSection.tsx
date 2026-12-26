"use client";

import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useLang } from '@/components/lang-provider';
import { ReferenceList } from '@/components/ui/reference-list';
import type { Description } from '@/lib/description';

const renderContentWithCenteredMath = (text: string) => {
  // Split the text by math delimiters ($...$ or $$...$$), preserving the delimiters.
  // The 's' flag allows '.' to match newline characters, for multi-line math.
  const parts = text.split(/(\$\$.*?\$\$|\$.*?\$)/s);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.startsWith('$') && part.endsWith('$')) {
          const math = part.replace(/^\$+|\$+$/g, '');

          // Heuristic to determine if the math should be a block element (centered).
          // A block if:
          // 1. The math content itself contains newlines (e.g., an array environment).
          // 2. It's surrounded by newlines (or document boundaries), meaning it was on its own line.
          const prevPart = index > 0 ? parts[index - 1] : '';
          const nextPart = index < parts.length - 1 ? parts[index + 1] : '';
          const isBlock =
            math.includes('\n') ||
            ((prevPart.trim() === '' || prevPart.endsWith('\n')) &&
             (nextPart.trim() === '' || nextPart.startsWith('\n')));

          if (isBlock) {
            return (
              <div key={index} className="text-center">
                <InlineMath math={math} />
              </div>
            );
          }
          return <InlineMath key={index} math={math} />;
        } else {
          // For text parts, render them while preserving whitespace and newlines.
          return (
            <span key={index} style={{ whiteSpace: 'pre-wrap' }}>
              {part}
            </span>
          );
        }
      })}
    </>
  );
};

export function DescriptionSection({ title, summary, formulas, rCode, references }: Description) {
  const { t } = useLang();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-3 text-lg font-bold">{title}</h2>
        <div className="max-w-[60rem] overflow-x-auto">
          {renderContentWithCenteredMath(summary)}
        </div>
      </div>
      <hr />
      <div>
        <h2 className="mb-3 text-lg font-bold">{t("Formulas")}</h2>
        <div className="max-w-[60rem] overflow-x-auto rounded-md border p-4">
          {renderContentWithCenteredMath(formulas)}
        </div>
      </div>
      <div>
        <h2 className="mb-3 text-lg font-bold">{t("R Code")}</h2>
        <SyntaxHighlighter language="r" showLineNumbers={true} style={vs} customStyle={{ margin: 0, maxWidth: '60rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 4, background: 'var(--card)', fontSize: '0.875rem' }}>
          {rCode}
        </SyntaxHighlighter>
      </div>
      <div>
        <h2 className="mb-3 text-lg font-bold">{t("References")}</h2>
        <ReferenceList references={references} />
      </div>
    </div>
  );
}
