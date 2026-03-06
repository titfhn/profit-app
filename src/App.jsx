import { useState, useMemo } from "react";

export default function ProfitCalculator() {
  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [commission, setCommission] = useState("");

  const result = useMemo(() => {
    const sp = parseFloat(sellingPrice) || 0;
    const cp = parseFloat(costPrice) || 0;
    const cm = parseFloat(commission) || 0;
    const commissionAmount = sp * (cm / 100);
    const profit = sp - cp - commissionAmount;
    const profitRate = sp > 0 ? (profit / sp) * 100 : 0;
    return { profit, profitRate };
  }, [sellingPrice, costPrice, commission]);

  const hasInput = sellingPrice !== "" || costPrice !== "" || commission !== "";
  const isPositive = result.profit >= 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0f1923 0%, #1a2d3d 50%, #0f1923 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      padding: "24px 16px 40px",
      fontFamily: "'Noto Sans JP', 'Hiragino Sans', sans-serif",
    }}>

      {/* Header */}
      <div style={{ width: "100%", maxWidth: 420, marginBottom: 28 }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 4,
        }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #00d4aa, #0095ff)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            boxShadow: "0 4px 15px rgba(0,212,170,0.4)",
          }}>💹</div>
          <h1 style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.5px",
          }}>利益計算アプリ</h1>
        </div>
        <p style={{ margin: 0, color: "#6b8ca8", fontSize: 13 }}>販売利益をすぐに計算できます</p>
      </div>

      {/* Input Card */}
      <div style={{
        width: "100%",
        maxWidth: 420,
        background: "rgba(255,255,255,0.05)",
        borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.1)",
        padding: "24px 20px",
        backdropFilter: "blur(10px)",
        marginBottom: 16,
      }}>
        <p style={{
          margin: "0 0 20px",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 2,
          color: "#00d4aa",
          textTransform: "uppercase",
        }}>入力項目</p>

        <InputField
          label="販売価格"
          unit="円"
          value={sellingPrice}
          onChange={setSellingPrice}
          placeholder="例：3,000"
          icon="🏷️"
        />
        <InputField
          label="仕入れ価格（送料含む）"
          unit="円"
          value={costPrice}
          onChange={setCostPrice}
          placeholder="例：1,500"
          icon="📦"
        />
        <InputField
          label="手数料"
          unit="％"
          value={commission}
          onChange={setCommission}
          placeholder="例：10"
          icon="💳"
          isLast
        />


      </div>

      {/* Result Card - always visible */}
      <div style={{
        width: "100%",
        maxWidth: 420,
        background: hasInput
          ? (isPositive ? "rgba(0,212,170,0.08)" : "rgba(255,80,80,0.08)")
          : "rgba(255,255,255,0.03)",
        borderRadius: 20,
        border: `1px solid ${hasInput ? (isPositive ? "rgba(0,212,170,0.3)" : "rgba(255,80,80,0.3)") : "rgba(255,255,255,0.08)"}`,
        padding: "24px 20px",
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}>
        <p style={{
          margin: "0 0 20px",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 2,
          color: hasInput ? (isPositive ? "#00d4aa" : "#ff6060") : "#4a7a99",
          textTransform: "uppercase",
          transition: "color 0.3s ease",
        }}>計算結果</p>

        <ResultRow
          label="利益"
          value={hasInput ? `${result.profit.toLocaleString("ja-JP", { maximumFractionDigits: 0 })} 円` : "--- 円"}
          isPositive={isPositive}
          hasInput={hasInput}
          large
        />

        <div style={{
          height: 1,
          background: hasInput ? (isPositive ? "rgba(0,212,170,0.2)" : "rgba(255,80,80,0.2)") : "rgba(255,255,255,0.06)",
          margin: "16px 0",
          transition: "background 0.3s ease",
        }} />

        <ResultRow
          label="利益率"
          value={hasInput ? `${result.profitRate.toFixed(1)} ％` : "--- ％"}
          isPositive={isPositive}
          hasInput={hasInput}
        />

        {/* Status Badge */}
        <div style={{
          marginTop: 20,
          padding: "10px 16px",
          borderRadius: 10,
          background: hasInput
            ? (isPositive ? "rgba(0,212,170,0.15)" : "rgba(255,80,80,0.15)")
            : "rgba(255,255,255,0.04)",
          display: "flex",
          alignItems: "center",
          gap: 8,
          transition: "background 0.3s ease",
        }}>
          <span style={{ fontSize: 18 }}>
            {hasInput ? (isPositive ? "✅" : "⚠️") : "📊"}
          </span>
          <span style={{
            fontSize: 13,
            color: hasInput ? (isPositive ? "#00d4aa" : "#ff6060") : "#4a7a99",
            fontWeight: 600,
            transition: "color 0.3s ease",
          }}>
            {hasInput
              ? (isPositive ? "黒字です" : "赤字です。価格を見直してください")
              : "数値を入力すると自動で計算されます"}
          </span>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, unit, value, onChange, placeholder, icon, isLast }) {
  return (
    <div style={{ marginBottom: isLast ? 0 : 16 }}>
      <label style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 13,
        color: "#8aaec4",
        fontWeight: 600,
        marginBottom: 8,
      }}>
        <span>{icon}</span>
        {label}
      </label>
      <div style={{
        display: "flex",
        alignItems: "center",
        background: "rgba(255,255,255,0.07)",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
        transition: "border-color 0.2s",
      }}>
        <input
          type="number"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            padding: "14px 12px",
            fontSize: 18,
            fontWeight: 700,
            color: "#ffffff",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
        />
        <span style={{
          padding: "0 16px",
          fontSize: 14,
          fontWeight: 700,
          color: "#4a7a99",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
          minWidth: 36,
          textAlign: "center",
        }}>{unit}</span>
      </div>
    </div>
  );
}

function ResultRow({ label, value, isPositive, hasInput, large }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
    }}>
      <span style={{
        fontSize: large ? 15 : 14,
        color: "#8aaec4",
        fontWeight: 600,
      }}>{label}</span>
      <span style={{
        fontSize: large ? 28 : 22,
        fontWeight: 800,
        color: hasInput ? (isPositive ? "#00d4aa" : "#ff6060") : "#3a5a70",
        letterSpacing: "-0.5px",
        transition: "color 0.3s ease",
      }}>{value}</span>
    </div>
  );
}
