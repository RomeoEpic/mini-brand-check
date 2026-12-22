import { brand } from "@/brand/brand";
import { ContrastChecker } from "./contrast-checker";
import { fontFamilies } from "./fonts";
import styles from "./page.module.css";

// Deze pagina draait op de server. Alleen ContrastChecker draait ook in de browser.
export default function BrandPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>{brand.name}</h1>
        <p>De kleuren en lettertypes van ons merk, en welke combinaties goed leesbaar zijn.</p>
      </header>

      <section aria-labelledby="kleuren">
        <h2 id="kleuren">Kleuren</h2>
        <ul className={styles.colors}>
          {brand.colors.map((color) => (
            <li key={color.name}>
              <div className={styles.swatch} style={{ backgroundColor: color.hex }} />
              <h3>{color.name}</h3>
              <code>{color.hex}</code>
              <p>{color.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="lettertypes">
        <h2 id="lettertypes">Lettertypes</h2>
        <ul className={styles.fonts}>
          {brand.fonts.map((font) => (
            <li key={font.name}>
              <div>
                <h3>{font.name}</h3>
                <p>{font.role}</p>
              </div>
              <p className={styles.sample} style={{ fontFamily: fontFamilies[font.name] }}>
                {font.sample}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contrast">
        <h2 id="contrast">Contrastcheck</h2>
        <ContrastChecker colors={brand.colors} />
      </section>
    </main>
  );
}
