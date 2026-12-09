
"use client";

import { useEffect, useState } from "react";
import { createClient } from "../../lib/supabase";

const sections = [
  ["Overview", "/admin"],
  ["Merchants", "/admin/merchants"],
  ["Shops", "/admin/shops"],
  ["Products", "/admin/products"],
  ["Orders", "/admin/orders"],
  ["Payments", "/admin/payments"],
  ["Subscriptions", "/admin/subscriptions"],
  ["Settings", "/admin/settings"],
];

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("Checking administrator access...");
  const [stats, setStats] = useState({
    users: 0,
    shops: 0,
    products: 0,
    orders: 0,
    payments: 0,
  });

  useEffect(() => {
    async function loadDashboard() {
      const supabase = createClient();

      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError || !user) {
        setMessage("Please log in with your administrator account.");
        setLoading(false);
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || profile?.role !== "admin") {
        setMessage("Access denied. Administrator access is required.");
        setLoading(false);
        return;
      }

      const [users, shops, products, orders, payments] =
        await Promise.all([
          supabase.from("profiles").select("*", { count: "exact", head: true }),
          supabase.from("shops").select("*", { count: "exact", head: true }),
          supabase.from("products").select("*", { count: "exact", head: true }),
          supabase.from("orders").select("*", { count: "exact", head: true }),
          supabase.from("rent_payments").select("*", { count: "exact", head: true }),
        ]);

      setStats({
        users: users.count ?? 0,
        shops: shops.count ?? 0,
        products: products.count ?? 0,
        orders: orders.count ?? 0,
        payments: payments.count ?? 0,
      });

      setMessage("Administrator access verified.");
      setLoading(false);
    }

    loadDashboard();
  }, []);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f4f6f9",
      padding: "24px",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        background: "#102b25",
        color: "white",
        padding: "24px",
        borderRadius: "14px"
      }}>
        <h1>Somali Online Market</h1>
        <p>Super Admin Dashboard</p>
        <p>{message}</p>
      </header>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <h2>Platform Overview</h2>

          <section style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "14px"
          }}>
            {Object.entries(stats).map(([name, value]) => (
              <article key={name} style={{
                background: "white",
                padding: "22px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px #00000010"
              }}>
                <h3>{name.charAt(0).toUpperCase() + name.slice(1)}</h3>
                <strong style={{ fontSize: "28px" }}>{value}</strong>
              </article>
            ))}
          </section>

          <h2>Management</h2>

          <nav style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px"
          }}>
            {sections.map(([name, url]) => (
              <a key={url} href={url} style={{
                background: "white",
                color: "#123b30",
                padding: "18px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "bold"
              }}>
                {name} →
              </a>
            ))}
          </nav>
        </>
      )}
    </main>
  );
}
