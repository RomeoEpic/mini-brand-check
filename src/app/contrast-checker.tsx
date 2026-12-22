"use client";

import { useState } from "react";
import type { BrandColor } from "@/brand/brand";
import { checkContrast, WCAG_MINIMUM } from "@/brand/contrast";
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
        <Verdict label="Normale tekst" minimum={WCAG_MINIMUM.AA.normal} passes={result.AA.normal} />
        <Verdict label="Grote tekst" minimum={WCAG_MINIMUM.AA.large} passes={result.AA.large} />
      </div>
      <p className={styles.note}>
        Grote tekst is minstens 24 px, of minstens 18,66 px als de tekst vet is.
      </p>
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

function Verdict(props: { label: string; minimum: number; passes: boolean }) {
  return (
    <p>
      <strong>
        {props.label}: {props.passes ? "voldoet aan AA" : "voldoet niet aan AA"}
      </strong>
      <br />
      Minimaal {props.minimum.toLocaleString("nl-NL")}:1 nodig
    </p>
  );
}
