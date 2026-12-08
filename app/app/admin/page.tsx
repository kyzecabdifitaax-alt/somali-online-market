
"use client";

import { useEffect, useState } from "react";
import { createClient } from "../../lib/supabase";

type Shop = {
  id: string;
  owner_id: string;
  name: string;
  phone: string;
  district: string;
  status: string;
  created_at: string;
};

export default function AdminDashboard() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("Hubinta maamulka...");
  const [isAdmin, setIsAdmin] = useState(false);

  const supabase = createClient();

  async function loadShops() {
    setLoading(true);
    setMessage("");

    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData.user) {
      setMessage("Fadlan marka hore gal account-ka Admin.");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", authData.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      setMessage("Ma lihid oggolaansho Admin.");
      setLoading(false);
      return;
    }

    setIsAdmin(true);

    const { data, error } = await supabase
      .from("shops")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Dukaamada lama soo bandhigi karin: " + error.message);
    } else {
      setShops(data || []);
      setMessage("");
    }

    setLoading(false);
  }

  async function changeStatus(shopId: string, status: string) {
    const { error } = await supabase
      .from("shops")
      .update({ status })
      .eq("id", shopId);

    if (error) {
      setMessage("Isbeddelku ma suuragelin: " + error.message);
      return;
    }

    setMessage("Xaaladda dukaanka waa la beddelay.");
    await loadShops();
  }

  useEffect(() => {
    loadShops();
  }, []);

  const pending = shops.filter((shop) => shop.status === "pending").length;
  const active = shops.filter((shop) => shop.status === "active").length;
  const suspended = shops.filter((shop) => shop.status === "suspended").length;

  return (
    <main style={{ maxWidth: 1100, margin: "30px auto", padding: 20 }}>
      <h1>Admin Dashboard</h1>
      <p>Maamulka Somali Online Market</p>

      {isAdmin && (
        <>
          <section style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            margin: "25px 0"
          }}>
            <div style={boxStyle}>Dhammaan ganacsatada: <b>{shops.length}</b></div>
            <div style={boxStyle}>Sugaya: <b>{pending}</b></div>
            <div style={boxStyle}>La oggolaaday: <b>{active}</b></div>
            <div style={boxStyle}>La hakiyey: <b>{suspended}</b></div>
          </section>

          <h2>Codsiyada iyo Dukaamada</h2>

          <button onClick={loadShops} style={buttonStyle}>
            Dib u cusboonaysii
          </button>

          {shops.map((shop) => (
            <article key={shop.id} style={shopStyle}>
              <h3>{shop.name}</h3>
              <p>Telefoon: {shop.phone}</p>
              <p>Degmo/Magaalo: {shop.district}</p>
              <p>Owner ID: {shop.owner_id}</p>
              <p>
                Xaaladda: <b>{shop.status}</b>
              </p>

              {shop.status === "pending" && (
                <>
                  <button
                    onClick={() => changeStatus(shop.id, "active")}
                    style={approveStyle}
                  >
                    Oggolow
                  </button>
                  <button
                    onClick={() => changeStatus(shop.id, "suspended")}
                    style={rejectStyle}
                  >
                    Diid
                  </button>
                </>
              )}

              {shop.status === "active" && (
                <button
                  onClick={() => changeStatus(shop.id, "suspended")}
                  style={rejectStyle}
                >
                  Hakad geli
                </button>
              )}

              {shop.status === "suspended" && (
                <button
                  onClick={() => changeStatus(shop.id, "active")}
                  style={approveStyle}
                >
                  Dib u hawlgeli
                </button>
              )}
            </article>
          ))}
        </>
      )}

      {loading && <p>Fadlan sug...</p>}
      {message && <p role="status">{message}</p>}
    </main>
  );
}

const boxStyle = {
  background: "#f1f5f9",
  padding: 18,
  borderRadius: 10,
  minWidth: 180,
};

const shopStyle = {
  border: "1px solid #ddd",
  borderRadius: 10,
  padding: 18,
  marginTop: 15,
};

const buttonStyle = {
  padding: 10,
  margin: "10px 0",
  cursor: "pointer",
};

const approveStyle = {
  padding: "10px 16px",
  marginRight: 10,
  background: "#087443",
  color: "white",
  border: 0,
  borderRadius: 6,
  cursor: "pointer",
};

const rejectStyle = {
  padding: "10px 16px",
  background: "#b42318",
  color: "white",
  border: 0,
  borderRadius: 6,
  cursor: "pointer",
};
