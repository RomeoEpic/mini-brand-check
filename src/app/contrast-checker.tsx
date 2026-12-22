"use client";

import { useState } from "react";
import type { BrandColor } from "@/brand/brand";
import {
  checkContrast,
  LARGE_TEXT_EXPLANATION,
  WCAG_MINIMUM,
  type ContrastResult,
} from "@/brand/contrast";
import styles from "./contrast-checker.module.css";

export function ContrastChecker({ colors }: { colors: BrandColor[] }) {
  const [text, setText] = useState(colors[0].hex);
  const [background, setBackground] = useState(colors[colors.length - 1].hex);
  const result = checkContrast(text, background);

  function swap() {
    setText(background);
    setBackground(text);
  }

  return (
    <div className={styles.checker}>
      <div className={styles.controls}>
        <ColorSelect label="Tekstkleur" colors={colors} value={text} onChange={setText} />
        <ColorSelect
          label="Achtergrondkleur"
          colors={colors}
          value={background}
          onChange={setBackground}
        />
        <button type="button" onClick={swap}>
          Wissel kleuren
        </button>
      </div>

      <div className={styles.preview} style={{ color: text, backgroundColor: background }}>
        <p className={styles.large}>Grote tekst</p>
        <p>Dit is normale tekst in de kleuren die je hebt gekozen.</p>
      </div>

      <div className={styles.result} aria-live="polite">
        <p className={styles.ratio}>{result.ratio.toLocaleString("nl-NL")}:1</p>
        <Verdict label="Normale tekst" size="normal" result={result} />
        <Verdict label="Grote tekst" size="large" result={result} />
      </div>
      <p className={styles.note}>{LARGE_TEXT_EXPLANATION}</p>
    </div>
  );
}

function ColorSelect(props: {
  label: string;
  colors: BrandColor[];
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <label>
      {props.label}
      <select value={props.value} onChange={(event) => props.onChange(event.target.value)}>
        {props.colors.map((color) => (
          <option key={color.name} value={color.hex}>
            {color.name} ({color.hex})
          </option>
        ))}
      </select>
    </label>
  );
}

function Verdict(props: { label: string; size: "normal" | "large"; result: ContrastResult }) {
  return (
    <div>
      <h3>{props.label}</h3>
      {(["AA", "AAA"] as const).map((level) => {
        const passes = props.result[level][props.size];
        const minimum = WCAG_MINIMUM[level][props.size].toLocaleString("nl-NL");

        // Het teken en de tekst zeggen hetzelfde als de kleur, zodat je de
        // uitslag ook begrijpt als je kleuren slecht kunt zien.
        return (
          <p key={level} className={styles.verdict}>
            <strong className={passes ? styles.pass : styles.fail}>
              <span aria-hidden="true">{passes ? "✓" : "✕"}</span> {level}
            </strong>{" "}
            {passes ? "Voldoet" : "Voldoet niet"} (minimaal {minimum}:1)
          </p>
        );
      })}
    </div>
  );
}
