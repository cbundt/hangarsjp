export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#111",
        fontFamily: "sans-serif",
        padding: "32px 16px",
        textAlign: "center",
      }}
    >
      <div style={{ marginBottom: "40px" }}>
        <span
          style={{
            color: "#E8503A",
            fontSize: "48px",
            fontWeight: 900,
            letterSpacing: "-1px",
          }}
        >
          Hangar
        </span>
        <span
          style={{
            color: "#ffffff",
            fontSize: "48px",
            fontWeight: 900,
            letterSpacing: "-1px",
          }}
        >
          SJP
        </span>
        <p
          style={{
            color: "#888",
            fontSize: "14px",
            marginTop: "8px",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          Ecossistema de Inovação · São José dos Pinhais / PR
        </p>
      </div>

      <a
        href="https://hangarsjp.com.br/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          backgroundColor: "#E8503A",
          color: "#fff",
          padding: "16px 40px",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: 700,
          textDecoration: "none",
          letterSpacing: "0.3px",
          transition: "opacity 0.2s",
        }}
        onMouseOver={(e) =>
          ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")
        }
        onMouseOut={(e) =>
          ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
        }
      >
        Acessar o sistema → hangarsjp.com.br
      </a>
    </main>
  );
}
