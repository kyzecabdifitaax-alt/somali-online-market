import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Somali Online Market</h1>
      <p>Suuqa ganacsatada Soomaaliyeed.</p>
      <Link href="/login">Login</Link>
      {" | "}
      <Link href="/seller">Seller Registration</Link>
    </main>
  );
}
