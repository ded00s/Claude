// Build: src/* → dist/index.html (bitta fayl) + supabase/seed.sql
// Ishga tushirish: node build.mjs
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const rd = p => readFileSync(join(root, p), 'utf8');

const data = rd('src/data.js');
const {CARS, DEMO} = new Function(data + '\nreturn {CARS, DEMO};')();

// ---- validate demo data ----
const models = new Set(CARS.flatMap(([b, ms]) => ms.map(m => `${b} ${m}`)));
const cats = ['brake','susp','light','filter','body','elec','charge','tyre','cool','interior','fluid','other'];
const skus = new Set();
for (const d of DEMO) {
  const [cat,, , sku, price, av, q, fits] = d;
  if (!cats.includes(cat)) throw new Error(`Unknown category ${cat} (${sku})`);
  if (!['ok','low','order'].includes(av)) throw new Error(`Bad availability ${av} (${sku})`);
  if (!['original','first','analog'].includes(q)) throw new Error(`Bad quality ${q} (${sku})`);
  if (price !== null && !(Number.isInteger(price) && price > 0)) throw new Error(`Bad price (${sku})`);
  if (skus.has(sku)) throw new Error(`Duplicate SKU ${sku}`);
  skus.add(sku);
  for (const m of fits ? fits.split(';') : []) if (!models.has(m)) throw new Error(`Unknown car "${m}" in ${sku}`);
}
for (const c of cats) if (!DEMO.some(d => d[0] === c)) throw new Error(`Empty category ${c}`);

// ---- dist/index.html ----
const logo = rd('src/logo.txt').trim();
const js = data + '\n' + rd('src/app.js').replace("'%%LOGO%%'", JSON.stringify(logo));
const html = rd('src/template.html').replace('/*CSS*/', () => rd('src/style.css')).replace('/*JS*/', () => js);
mkdirSync(join(root, 'dist'), {recursive: true});
writeFileSync(join(root, 'dist/index.html'), html);

// ---- supabase/seed.sql ----
const s = v => v === null || v === undefined ? 'null' : typeof v === 'number' ? String(v) : typeof v === 'boolean' ? String(v) : `'${String(v).replace(/'/g, "''")}'`;
const carRows = CARS.flatMap(([b, ms]) => ms.map((m, i) => `  (${s(b)}, ${s(m)}, ${i + 1})`)).join(',\n');
const prodRows = DEMO.map((d, i) => `  (${[d[1], d[2], d[0], d[7] ? d[7].split(';').join(', ') : '', d[3], d[4], d[5], d[6], !!d[8], true, i + 1].map(s).join(', ')})`).join(',\n');
const seed = `-- Avaz Avto Parts — boshlangʻich maʼlumotlar / начальные данные
-- Supabase → SQL Editor → shu faylni toʻliq qoʻying va «Run» bosing. Qayta ishga tushirish xavfsiz:
-- bor mashina va artikullar takrorlanmaydi. Narxlar NAMUNA — admin paneldan oʻzgartiring.
-- Сгенерировано build.mjs из src/data.js — правьте данные там, а не здесь.

begin;

-- 1) Yangi boʻlimlarga ruxsat (tyre, cool, interior, fluid). Eski CHECK boʻlsa — almashtiramiz.
do $$
declare r record;
begin
  for r in select conname from pg_constraint
           where conrelid = 'public.products'::regclass and contype = 'c'
             and pg_get_constraintdef(oid) ilike '%category%'
  loop
    execute format('alter table public.products drop constraint %I', r.conname);
  end loop;
end $$;
alter table public.products add constraint products_category_check
  check (category in (${cats.map(s).join(', ')})) not valid;

-- 2) Mashinalar (${models.size} ta model)
insert into public.cars (brand, model, sort)
select v.brand, v.model, v.sort from (values
${carRows}
) as v(brand, model, sort)
where not exists (select 1 from public.cars c where c.brand = v.brand and c.model = v.model);

-- 3) Mahsulotlar (${DEMO.length} ta, ${cats.length} boʻlim)
insert into public.products (name_uz, name_ru, category, fits, sku, price, availability, quality, is_new, is_active, sort)
select v.name_uz, v.name_ru, v.category, v.fits, v.sku, v.price, v.availability, v.quality, v.is_new, v.is_active, v.sort from (values
${prodRows}
) as v(name_uz, name_ru, category, fits, sku, price, availability, quality, is_new, is_active, sort)
where not exists (select 1 from public.products p where p.sku = v.sku);

commit;
`;
mkdirSync(join(root, 'supabase'), {recursive: true});
writeFileSync(join(root, 'supabase/seed.sql'), seed);

console.log(`dist/index.html  ${(html.length / 1024).toFixed(1)} KB`);
console.log(`supabase/seed.sql  ${models.size} models, ${DEMO.length} products, ${cats.length} categories`);
