import { ImageResponse } from "next/og";

export const alt = "Cosmos Kyeremeh — Thoughtful code. Human experiences.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ background: "#101311", color: "#efeee7", width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "80px", justifyContent: "space-between" }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}><span>cosmos.</span><span style={{ color: "#cdbd86" }}>FRONTEND-FOCUSED BUILDER</span></div><div style={{ display: "flex", flexDirection: "column", fontSize: 76, letterSpacing: -3 }}><span>Thoughtful code.</span><span style={{ color: "#d8c98b" }}>Human experiences.</span></div><div style={{ display: "flex", fontSize: 23, color: "#a7aaa2" }}>Cosmos Kyeremeh · Computer Science & Engineering · Ghana</div></div>, size);
}
