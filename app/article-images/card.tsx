// Standalone search artwork. This component never renders in the page or social metadata.
export function articleCard(title: string, category: string, photo: string) {
  return (
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#121719", color: "#faf7ef" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 760, padding: 56 }}>
        <div style={{ color: "#d8bd88", fontSize: 26, letterSpacing: 3 }}>{category.toUpperCase()}</div>
        <div style={{ fontSize: title.length > 68 ? 51 : 59, lineHeight: 1.12, margin: "34px 0" }}>{title}</div>
        <div style={{ borderTop: "2px solid #937a51", paddingTop: 23, fontSize: 26 }}>Vertalis Legal Counsel</div>
      </div>
      {/* A local data URI is required by the static image renderer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/jpeg;base64,${photo}`} style={{ width: 440, height: "100%", objectFit: "cover" }} />
    </div>
  );
}
