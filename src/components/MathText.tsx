"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathBlock({
  latex,
  displayMode = true,
  className = "",
}: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders plain prose with inline `$...$` LaTeX and bold `**...**` spans cleanly via KaTeX.
 */
export function MathText({ text, className = "" }: MathTextProps) {
  const segments = useMemo(() => {
    const parts: { type: "text" | "math" | "bold"; value: string }[] = [];
    const regex = /(\$[^$]+\$|\*\*[^*]+\*\*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: "text",
          value: text.slice(lastIndex, match.index),
        });
      }
      const token = match[0];
      if (token.startsWith("$") && token.endsWith("$")) {
        parts.push({
          type: "math",
          value: token.slice(1, -1),
        });
      } else if (token.startsWith("**") && token.endsWith("**")) {
        parts.push({
          type: "bold",
          value: token.slice(2, -2),
        });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({ type: "text", value: text.slice(lastIndex) });
    }
    return parts;
  }, [text]);

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.type === "math") {
          return (
            <MathBlock
              key={i}
              latex={seg.value}
              displayMode={false}
              className="mx-0.5 inline-block align-baseline text-cyan-200"
            />
          );
        }
        if (seg.type === "bold") {
          return (
            <strong key={i} className="font-semibold text-amber-200">
              {seg.value}
            </strong>
          );
        }
        return <React.Fragment key={i}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
}
