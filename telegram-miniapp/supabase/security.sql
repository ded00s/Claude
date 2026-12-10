-- Avaz Avto Parts — himoya / защита (ixtiyoriy, lekin tavsiya etiladi)
-- Supabase → SQL Editor → qoʻying va «Run». Qayta ishga tushirish xavfsiz.
-- Mavjud RLS siyosatlariga TEGMAYDI — faqat qoʻshimcha cheklovlar qoʻshadi.

begin;

-- 1) Zayavkalar uchun server tomonida cheklovlar (klientni chetlab oʻtib boʻlmaydi).
--    NOT VALID: eski yozuvlar tekshirilmaydi, faqat yangilari.
alter table public.orders drop constraint if exists orders_customer_name_len;
alter table public.orders add constraint orders_customer_name_len check (char_length(customer_name) between 1 and 80) not valid;
alter table public.orders drop constraint if exists orders_phone_len;
alter table public.orders add constraint orders_phone_len check (char_length(phone) between 7 and 30) not valid;
alter table public.orders drop constraint if exists orders_note_len;
alter table public.orders add constraint orders_note_len check (note is null or char_length(note) <= 1000) not valid;
alter table public.orders drop constraint if exists orders_product_name_len;
alter table public.orders add constraint orders_product_name_len check (product_name is null or char_length(product_name) <= 200) not valid;
alter table public.orders drop constraint if exists orders_qty_range;
alter table public.orders add constraint orders_qty_range check (qty between 1 and 99) not valid;

-- 2) Antispam: bir raqamdan 10 daqiqada 20 tadan, umuman 1 daqiqada 60 tadan ortiq zayavka boʻlmaydi.
--    (Savatda 15 tagacha detal — bitta buyurtma limitga sigʻadi.) Ilova "rate_limit" xatosini koʻrsatadi.
create or replace function public.orders_rate_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.orders
      where phone = new.phone and created_at > now() - interval '10 minutes') >= 20 then
    raise exception 'rate_limit: too many orders for this phone' using errcode = 'P0001';
  end if;
  if (select count(*) from public.orders where created_at > now() - interval '1 minute') >= 60 then
    raise exception 'rate_limit: too many orders' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.orders_rate_limit() from public, anon, authenticated;
drop trigger if exists orders_rate_limit on public.orders;
create trigger orders_rate_limit before insert on public.orders
  for each row execute function public.orders_rate_limit();
create index if not exists orders_phone_created_idx on public.orders (phone, created_at desc);

commit;

-- 3) TEKSHIRING / ПРОВЕРЬТЕ (faqat oʻqiydi):
--    Har bir INSERT/UPDATE/DELETE siyosatida products, orders va storage uchun is_admin() boʻlishi shart,
--    oddiy "authenticated" yoki "true" emas. Aks holda roʻyxatdan oʻtgan istalgan odam katalogni oʻzgartira oladi.
-- select tablename, policyname, roles, cmd, qual, with_check from pg_policies
--   where schemaname = 'public' order by tablename, cmd;
-- select policyname, roles, cmd, qual, with_check from pg_policies
--   where schemaname = 'storage' and tablename = 'objects';
--
-- 4) Dashboard'da: Authentication → Sign In / Providers → Email → «Allow new users to sign up» ni OʻCHIRING.
--    Hozir ochiq: istalgan odam akkaunt yarata oladi. Xodimlarni qoʻlda qoʻshing (Authentication → Users → Add user).
