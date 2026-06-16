"use client";

import { useState } from "react";
import CryptoJS from "crypto-js";

const SEED_ID =
  "075dd577f208bf6e082dd0f98f188929d4d3da920dec494547cc5acd59a6a0e0";

const encode = (value: string) => {
  if (!value) return "";

  const hmac = CryptoJS.HmacSHA256(value, SEED_ID);
  const md5 = CryptoJS.MD5(hmac).toString(CryptoJS.enc.Hex);
  const arr = md5
    .match(/.{1,4}/g)
    ?.join("-")
    .split("-");

  if (!arr || arr.length < 7) return "";

  return `${arr[0]}-${arr[2]}-${arr[4]}-${arr[6]}`;
};

export default function EncodePage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    const encoded = encode(input);
    setResult(encoded);
  };

  return (
    <div
      style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h1 style={{ color: "#000" }}>Generator</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter value "
        style={{
          width: "100%",
          padding: 10,
          marginTop: 8,
          marginBottom: 16,
          border: "1px solid #ccc",
          borderRadius: 4,
          color: "#000",
        }}
      />

      <button
        onClick={handleGenerate}
        style={{
          padding: "10px 16px",
          borderRadius: 4,
          border: "none",
          background: "#000",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Generate
      </button>

      {result && (
        <div
          style={{
            marginTop: 24,
            padding: 16,
            border: "1px solid #ddd",
            borderRadius: 4,
            background: "#f9f9f9",
            color: "#000",
          }}
        >
          <strong>Generated Key:</strong>
          <div style={{ marginTop: 8, fontFamily: "monospace" }}>{result}</div>
        </div>
      )}
    </div>
  );
}
