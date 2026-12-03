"use client";

import { useState, useEffect } from "react";

const poetryCollection = [
  {
    urdu: "زندگی کیا ہے عناصر میں ظہور ترتیب\nموت کیا ہے انہی اجزا کی تفریق",
    translation: "Life is the arrangement of elements in harmony, death is their separation.",
    poetEng: "Allama Iqbal",
  },
  {
    urdu: "خودی کو کر بلند اتنا کہ ہر تقدیر سے پہلے\nخدا بندے سے خود پوچھے بتا تیری رضا کیا ہے",
    translation: "Raise yourself so high that before every decree, God asks you what your wish is.",
    poetEng: "Allama Iqbal",
  },
  {
    urdu: "دل کی ویرانی کا کیا مذکور ہے\nیہ نگر سو مرتبہ لوٹا گیا",
    translation: "What mention of the heart's desolation? This city has been plundered a hundred times.",
    poetEng: "Mirza Ghalib",
  },
  {
    urdu: "ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے\nبہت نکلے مرے ارمان لیکن پھر بھی کم نکلے",
    translation: "Thousands of desires, each worth dying for. Many fulfilled, yet they remain incomplete.",
    poetEng: "Mirza Ghalib",
  },
  {
    urdu: "نہ صبر میں نہ تڑپ میں نہ اضطراب میں ہوں\nیہ کیفیت بھی نرالی ہے جذب میں ہوں",
    translation: "Neither in patience, nor restlessness. This state is unique — I am absorbed.",
    poetEng: "Ahmad Faraz",
  },
  {
    urdu: "کبھی ہم خوب تھے، کبھی زمانہ خوب تھا\nکبھی دنیا میں ایسا بھی زمانہ خوب تھا",
    translation: "Sometimes we were good, sometimes the times were good.",
    poetEng: "Faiz Ahmad Faiz",
  },
  {
    urdu: "محبت نے وہ راہ دکھائی جو میرے لیے بند تھی\nمجھے خود سے ملا دیا جو میں اپنے سے جدا تھا",
    translation: "Love showed me the path that was closed for me. It reunited me with myself.",
    poetEng: "Jaun Elia",
  },
  {
    urdu: "یہ دنیا اپنی جگہ پر ہے کچھ تم نے بدلنا ہے\nتمہیں اپنی نگاہوں کو بدلنا ہوگا",
    translation: "The world remains as it is. It is your perspective that needs to change.",
    poetEng: "Wasif Ali Wasif",
  },
  {
    urdu: "صبر کا پھل میٹھا ہوتا ہے\nہر رات کے بعد صبح ہوتی ہے",
    translation: "The fruit of patience is sweet. After every night comes the morning.",
    poetEng: "VOID THEORY",
  },
  {
    urdu: "یادوں کی کرنسی سے امیر ہیں ہم\nدل کے خزانے میں سب کچھ ہے",
    translation: "We are rich with the currency of memories. Everything lives in the treasure of the heart.",
    poetEng: "VOID THEORY",
  },
];

export default function InteractivePoetry() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => advance(), 7000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  function goTo(index) {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsAnimating(false);
    }, 350);
  }

  function advance() {
    goTo((currentIndex + 1) % poetryCollection.length);
  }

  const current = poetryCollection[currentIndex];

  return (
    <section
      style={{
        position: "relative",
        padding: "110px 6%",
        textAlign: "center",
        background: "var(--warm-cream)",
        borderTop: "1px solid var(--beige-light)",
        borderBottom: "1px solid var(--beige-light)",
        overflow: "hidden",
      }}
    >

      {/* ── BRAND WATERMARK SHADOW ───────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          letterSpacing: "0.08em",
          fontSize: "clamp(60px, 12vw, 150px)",
          color: "transparent",
          WebkitTextStroke: "1px rgba(92, 26, 26, 0.13)",
          lineHeight: 1,
        }}
      >
        VOID THEORY
      </div>

      {/* ── ORNAMENT ─────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "14px",
          marginBottom: "36px",
        }}
      >
        <span style={{ width: "48px", height: "1px", background: "var(--gold)", display: "block" }} />
        <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--gold)", display: "block" }} />
        <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--gold)", display: "block" }} />
        <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--gold)", display: "block" }} />
        <span style={{ width: "48px", height: "1px", background: "var(--gold)", display: "block" }} />
      </div>

      <p
        style={{
          fontSize: "9px",
          letterSpacing: "0.3em",
          fontWeight: 600,
          color: "var(--gold)",
          marginBottom: "44px",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        THE WORDS BEHIND THE WEAR
      </p>

      {/* ── POETRY CONTENT ───────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? "translateY(12px)" : "translateY(0)",
          transition: "opacity 0.35s ease, transform 0.35s ease",
          minHeight: "180px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: "clamp(22px, 3.8vw, 40px)",
            color: "var(--burgundy-dark)",
            direction: "rtl",
            lineHeight: 2.4,
            margin: "0 0 20px",
            fontWeight: 500,
            maxWidth: "800px",
          }}
        >
          {current.urdu}
        </p>

        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "17px",
            color: "#7A5248",
            marginBottom: "20px",
            maxWidth: "560px",
            lineHeight: 1.7,
          }}
        >
          {current.translation}
        </p>

        <p
          style={{
            fontSize: "9px",
            letterSpacing: "0.28em",
            color: "var(--gold)",
            fontWeight: 500,
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {current.poetEng}
        </p>
      </div>

      {/* ── DOT NAVIGATION ONLY ──────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          marginTop: "48px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {poetryCollection.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Poetry ${index + 1}`}
            style={{
              width: currentIndex === index ? "28px" : "6px",
              height: "6px",
              borderRadius: "3px",
              background: currentIndex === index ? "var(--burgundy-dark)" : "var(--beige)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.35s ease",
              opacity: currentIndex === index ? 1 : 0.5,
            }}
          />
        ))}
      </div>

    </section>
  );
}
