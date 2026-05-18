import { useState, useEffect } from "react";

export default function ShopPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [shake, setShake] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // جيبي المنتج من الداتابيز
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => {
        setProduct(data[0]); // أول منتج
        setLoading(false);
      })
      .catch(() => {
        setError("❌ تعذر الاتصال بالسيرفر");
        setLoading(false);
      });
  }, []);

  const originalPrice = product ? parseFloat(product.price) : 0;
  const discountAmount = applied
    ? Math.round((originalPrice * applied.discount) / 100)
    : 0;
  const finalPrice = (originalPrice - discountAmount) * quantity;

  async function applyCoupon() {
    const code = coupon.trim();
    if (!code) return;

    try {
      const res = await fetch("http://localhost:5000/check-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();

      if (data.valid) {
        setApplied({ discount: data.discount, label: `${data.discount}% خصم` });
        setCouponError("");
      } else {
        setApplied(null);
        setCouponError("كود الخصم غير صحيح ❌");
        setShake(true);
        setTimeout(() => setShake(false), 500);
      }
    } catch {
      setCouponError("❌ تعذر الاتصال بالسيرفر");
    }
  }

  function removeCoupon() {
    setApplied(null);
    setCoupon("");
    setCouponError("");
  }

  function handleAddToCart() {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (loading) return (
    <div style={{
      minHeight: "100vh", background: "#0f0e0c",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#c9a84c", fontFamily: "Georgia, serif", fontSize: 18
    }}>
      جاري التحميل...
    </div>
  );

  if (error) return (
    <div style={{
      minHeight: "100vh", background: "#0f0e0c",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#ef4444", fontFamily: "Georgia, serif", fontSize: 16, direction: "rtl"
    }}>
      {error} — تأكدي إن الـ server شغال على port 5000
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f0e0c",
      fontFamily: "'Georgia', serif",
      color: "#f0ebe0",
      direction: "rtl",
    }}>
      {/* Header */}
      <header style={{
        borderBottom: "1px solid #2a2620",
        padding: "18px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky", top: 0, zIndex: 100, background: "#0f0e0c",
      }}>
        <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2, color: "#c9a84c" }}>
          ✦ LUMIÈRE
        </span>
        <nav style={{ display: "flex", gap: 28, fontSize: 13, color: "#888", letterSpacing: 1 }}>
          <span style={{ cursor: "pointer", color: "#c9a84c" }}>الرئيسية</span>
          <span style={{ cursor: "pointer" }}>المنتجات</span>
          <span style={{ cursor: "pointer" }}>عن المتجر</span>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ textAlign: "center", padding: "60px 20px 20px", position: "relative" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(201,168,76,0.12), transparent)",
          pointerEvents: "none",
        }} />
        <p style={{ color: "#c9a84c", letterSpacing: 4, fontSize: 11, marginBottom: 12 }}>EXCLUSIVE COLLECTION</p>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 400, lineHeight: 1.15, margin: "0 auto" }}>
          <em style={{ fontStyle: "italic", color: "#c9a84c" }}>{product?.name}</em>
        </h1>
      </section>

      {/* Product */}
      <main style={{
        maxWidth: 960, margin: "0 auto", padding: "40px 20px 80px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start",
      }}>
        {/* Image */}
        <div style={{
          borderRadius: 4, overflow: "hidden", background: "#1a1814",
          border: "1px solid #2a2620", aspectRatio: "3/4",
          display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
        }}>
          <div style={{ fontSize: 100, filter: "drop-shadow(0 0 40px rgba(201,168,76,0.4))" }}>
            {product?.image || "🫙"}
          </div>
          <div style={{
            position: "absolute", bottom: 20, left: 20,
            background: "#c9a84c", color: "#0f0e0c",
            fontSize: 11, fontWeight: 700, padding: "5px 12px", letterSpacing: 2,
          }}>BESTSELLER</div>
          {applied && (
            <div style={{
              position: "absolute", top: 16, right: 16,
              background: "#1a4d2e", color: "#4ade80",
              fontSize: 11, fontWeight: 700, padding: "5px 12px", borderRadius: 2,
            }}>
              -{applied.discount}% مفعّل ✓
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p style={{ color: "#666", fontSize: 12, letterSpacing: 3, marginBottom: 8 }}>EAU DE PARFUM · 100ML</p>
          <h2 style={{ fontSize: 30, fontWeight: 400, marginBottom: 10 }}>{product?.name}</h2>
          <p style={{ color: "#888", fontSize: 14, lineHeight: 1.8, marginBottom: 28 }}>
            {product?.description}
          </p>

          {/* Price */}
          <div style={{ marginBottom: 24 }}>
            {applied ? (
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontSize: 32, fontWeight: 700, color: "#c9a84c" }}>
                  {(originalPrice - discountAmount).toLocaleString()} ج.م
                </span>
                <span style={{ fontSize: 18, color: "#555", textDecoration: "line-through" }}>
                  {originalPrice.toLocaleString()} ج.م
                </span>
                <span style={{
                  background: "#1a4d2e", color: "#4ade80",
                  fontSize: 12, padding: "3px 10px", borderRadius: 2,
                }}>
                  وفّرت {discountAmount} ج.م!
                </span>
              </div>
            ) : (
              <span style={{ fontSize: 32, fontWeight: 700, color: "#c9a84c" }}>
                {originalPrice.toLocaleString()} ج.م
              </span>
            )}
          </div>

          {/* Quantity */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <span style={{ fontSize: 13, color: "#888" }}>الكمية:</span>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid #2a2620", borderRadius: 2 }}>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} style={{
                width: 36, height: 36, background: "none", border: "none",
                color: "#c9a84c", fontSize: 18, cursor: "pointer",
              }}>−</button>
              <span style={{ padding: "0 16px", fontSize: 15 }}>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} style={{
                width: 36, height: 36, background: "none", border: "none",
                color: "#c9a84c", fontSize: 18, cursor: "pointer",
              }}>+</button>
            </div>
            {quantity > 1 && (
              <span style={{ fontSize: 12, color: "#888" }}>
                الإجمالي: <strong style={{ color: "#c9a84c" }}>{finalPrice.toLocaleString()} ج.م</strong>
              </span>
            )}
          </div>

          {/* Coupon */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>كود الخصم</p>
            {!applied ? (
              <div style={{ display: "flex" }}>
                <input
                  value={coupon}
                  onChange={e => { setCoupon(e.target.value); setCouponError(""); }}
                  onKeyDown={e => e.key === "Enter" && applyCoupon()}
                  placeholder="أدخل الكود هنا..."
                  style={{
                    flex: 1, background: "#1a1814",
                    border: "1px solid " + (couponError ? "#ef4444" : "#2a2620"),
                    borderLeft: "none", color: "#f0ebe0",
                    padding: "11px 14px", fontSize: 14, outline: "none",
                    direction: "ltr", letterSpacing: 2,
                    animation: shake ? "shake 0.4s ease" : "none",
                    borderRadius: "0 2px 2px 0",
                  }}
                />
                <button onClick={applyCoupon} style={{
                  background: "#c9a84c", color: "#0f0e0c", border: "none",
                  padding: "11px 20px", fontSize: 13, fontWeight: 700,
                  cursor: "pointer", letterSpacing: 1, borderRadius: "2px 0 0 2px",
                }}>تطبيق</button>
              </div>
            ) : (
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "#0d2818", border: "1px solid #1a4d2e",
                padding: "10px 14px", borderRadius: 2,
              }}>
                <span style={{ color: "#4ade80", fontSize: 13 }}>
                  ✓ &nbsp;{coupon.toUpperCase()} — {applied.label} مفعّل
                </span>
                <button onClick={removeCoupon} style={{
                  background: "none", border: "none", color: "#666",
                  cursor: "pointer", fontSize: 16, padding: 0,
                }}>×</button>
              </div>
            )}
            {couponError && <p style={{ color: "#ef4444", fontSize: 12, marginTop: 6 }}>{couponError}</p>}
          </div>

          {/* Add to Cart */}
          <button onClick={handleAddToCart} style={{
            width: "100%", padding: "15px",
            background: added ? "#1a4d2e" : "#c9a84c",
            color: added ? "#4ade80" : "#0f0e0c",
            border: "none", fontSize: 14, fontWeight: 700,
            letterSpacing: 2, cursor: "pointer", borderRadius: 2,
            transition: "all 0.3s ease",
          }}>
            {added ? "✓ تمت الإضافة للسلة!" : "أضف للسلة"}
          </button>

          {/* Trust badges */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            marginTop: 20, padding: "16px 0", borderTop: "1px solid #1e1c18",
          }}>
            {[["🚚", "توصيل مجاني"], ["↩️", "إرجاع ٣٠ يوم"], ["🔒", "دفع آمن"]].map(([icon, text]) => (
              <div key={text} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 18 }}>{icon}</div>
                <div style={{ fontSize: 11, color: "#666", marginTop: 4 }}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: #444; }
        @media (max-width: 640px) {
          main { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
