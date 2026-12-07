# Somali Online Market — bilowga mashruuca

Mashruucan waa mid cusub oo ka madax-bannaan mashruuc kasta oo hore.

## Waxa ku jira
- Bogga hore ee suuqa iyo qaybaha alaabta
- Bogga diiwaangelinta ganacsatada
- Bogga gelitaanka (UI bilow ah)
- Supabase SQL schema: profiles, shops, products, subscriptions, EVC rent payments, orders
- Row Level Security (RLS) policies bilow ah

## Xogta ganacsiga
- Kirada: $10 / 30 maalmood
- Habka: EVC Plus
- Lambarka lacagta: 616440642
- Lacagta si otomaatig ah looma xaqiijinayo: maamulka ayaa hubinaya transaction reference, kadibna ansixinaya.

## Waxa wali u baahan in la dhammeystiro
Tani waa starter project, ma aha adeeg production diyaar u ah macaamiil. Waxaa xiga:
1. Samee Supabase project cusub oo magaciisu yahay `somali-online-market`.
2. Supabase SQL Editor ku orod `supabase/schema.sql`.
3. Authentication-ka ku xir signup/login iyo profile creation.
4. Ku dar admin dashboard, payment verification, product upload (Supabase Storage), orders iyo checkout/contact flow.
5. Deji `NEXT_PUBLIC_SUPABASE_URL` iyo `NEXT_PUBLIC_SUPABASE_ANON_KEY` gudaha `.env.local`.
6. Tijaabi RLS iyo checkout ka hor inta aan dadweynaha loo furin.

## Local run
Node.js 20+ ayaa loo baahan yahay.
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Amniga muhiimka ah
- Ha gelin Supabase `service_role` key gudaha browser ama `NEXT_PUBLIC_` variable.
- Ha ka dhigin qof walba admin. Marka hore samee account-kaaga, kadib role-ka `admin` si ammaan ah ugu beddel Supabase SQL Editor.
- Caddeynta EVC iyo transaction reference ha loo muujin dadweynaha.
