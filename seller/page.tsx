
"use client";

import { useState } from "react";
import { createClient } from "../../lib/supabase";

export default function SellerRegistration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [shop, setShop] = useState("");
  const [district, setDistrict] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function registerSeller(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const slug = shop
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            phone,
          },
        },
      });

      if (error) throw error;

      if (data.session && data.user) {
        const { error: shopError } = await supabase
          .from("shops")
          .insert({
            owner_id: data.user.id,
            name: shop,
            slug: `${slug}-${data.user.id.slice(0, 6)}`,
            phone,
            district,
            status: "pending",
          });

        if (shopError) throw shopError;

        setMessage("Account-ka iyo codsiga dukaanka waa la sameeyay. Sug oggolaanshaha maamulka.");
      } else {
        setMessage("Account-ka waa la sameeyay. Fadlan xaqiiji email-kaaga, kadib gal si loo dhammeystiro diiwaangelinta dukaanka.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Cilad ayaa dhacday. Mar kale isku day."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 520, margin: "40px auto", padding: 24 }}>
      <h1>Iska diiwaangeli ganacsade</h1>
      <p>Sameyso account oo codso dukaan kuu gaar ah.</p>

      <form onSubmit={registerSeller}>
        <label>Magacaaga</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} />

        <label>Email</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Telefoon</label>
        <input required value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label>Password</label>
        <input type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />

        <label>Magaca dukaanka</label>
        <input required value={shop} onChange={(e) => setShop(e.target.value)} />

        <label>Degmada / Magaalada</label>
        <input required value={district} onChange={(e) => setDistrict(e.target.value)} />

        <button type="submit" disabled={loading}>
          {loading ? "Sug..." : "Diiwaangeli dukaankayga"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}

      <style jsx>{`
        form { display: grid; gap: 10px; margin-top: 24px; }
        input { padding: 12px; border: 1px solid #ccc; border-radius: 8px; }
        button { padding: 14px; background: #087443; color: white; border: 0; border-radius: 8px; cursor: pointer; }
        button:disabled { opacity: 0.6; }
      `}</style>
    </main>
  );
}
