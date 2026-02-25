import { useState, useCallback } from "react";

function generatePalette(): string[] {
  const baseHue = Math.random() * 360;
  const offsets = [0, 72, 144, 216, 288];
  const jitter = 15;

  return offsets.map((offset) => {
    const hue = (baseHue + offset + (Math.random() * jitter * 2 - jitter)) % 360;
    const saturation = 60 + Math.random() * 15;
    const lightness = 55 + Math.random() * 10;
    return hslToHex(hue, saturation, lightness);
  });
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function App() {
  const [palette, setPalette] = useState<string[]>(generatePalette);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = useCallback(async (hex: string, index: number) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1200);
    } catch {
      const input = document.createElement("input");
      input.value = hex;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1200);
    }
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Color Palette Generator</h1>
      <p style={styles.subtitle}>Click a swatch to copy its hex code</p>

      <div style={styles.paletteRow}>
        {palette.map((hex, i) => (
          <button
            key={`${hex}-${i}`}
            onClick={() => handleCopy(hex, i)}
            style={{
              ...styles.swatch,
              backgroundColor: hex,
            }}
            aria-label={`Copy ${hex}`}
          >
            <span style={styles.hexLabel}>
              {copiedIndex === i ? "Copied!" : hex}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={() => setPalette(generatePalette())}
        style={styles.generateBtn}
      >
        Generate New Palette
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f0f0f",
    color: "#e0e0e0",
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    padding: "2rem",
    gap: "1.5rem",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: 600,
    margin: 0,
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontSize: "0.95rem",
    color: "#888",
    margin: 0,
  },
  paletteRow: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: "1rem",
  },
  swatch: {
    width: "140px",
    height: "180px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    padding: "0 0 14px 0",
    transition: "transform 0.15s ease, box-shadow 0.15s ease",
    boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
    outline: "none",
  },
  hexLabel: {
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "#fff",
    textShadow: "0 1px 4px rgba(0,0,0,0.6)",
    letterSpacing: "0.02em",
    textTransform: "uppercase",
    userSelect: "none",
  },
  generateBtn: {
    marginTop: "1rem",
    padding: "0.75rem 2rem",
    fontSize: "1rem",
    fontWeight: 500,
    borderRadius: "8px",
    border: "1px solid #333",
    backgroundColor: "#1a1a1a",
    color: "#e0e0e0",
    cursor: "pointer",
    transition: "background-color 0.15s ease, border-color 0.15s ease",
  },
};

export default App;
