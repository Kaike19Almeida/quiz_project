import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #000000, #1a1a1a)",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif",
        padding: "24px",
      }}
    >
      <section
        style={{
          maxWidth: "560px",
          width: "100%",
          textAlign: "center",
          background: "rgba(255, 255, 255, 0.08)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          borderRadius: "16px",
          padding: "40px 32px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", margin: "0 0 16px" }}>🎵 Quiz Musical</h1>
        <p style={{ fontSize: "1.1rem", lineHeight: 1.6, margin: "0 0 32px", color: "#e0e0e0" }}>
          Teste seus conhecimentos de música: responda às perguntas, acumule
          pontos e descubra seu resultado ao final.
        </p>
        <Link
          href="/quiz"
          style={{
            display: "inline-block",
            background: "#ff4d4d",
            color: "#ffffff",
            fontSize: "1.1rem",
            fontWeight: "bold",
            textDecoration: "none",
            padding: "14px 36px",
            borderRadius: "999px",
          }}
        >
          Começar o quiz
        </Link>
        <p style={{ marginTop: "24px" }}>
          <Link href="/produtos" style={{ color: "#cccccc" }}>
            Ver produtos
          </Link>
        </p>
      </section>
    </main>
  );
}
