import { profile } from "@/content/profile";

export const socialImageAlt = `${profile.name} — ${profile.title}`;
export const socialImageSize = { width: 1200, height: 630 };

export function SocialImage() {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        color: "#111111",
        padding: "72px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: -120,
          top: -220,
          width: 620,
          height: 620,
          border: "2px solid #B8975A",
          borderRadius: "50%",
          opacity: 0.2,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 30,
          maxWidth: 850,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            color: "#111111",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          <span>MP</span>
          <span>PORTFOLIO · LOMÉ, TOGO</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <span style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.05 }}>
            {profile.name}
          </span>
          <span
            style={{
              color: "#5F5558",
              fontSize: 34,
            }}
          >
            {profile.title}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            width: 132,
            height: 5,
            borderRadius: 4,
            backgroundColor: "#E8A0B4",
          }}
        />
      </div>
    </div>
  );
}
