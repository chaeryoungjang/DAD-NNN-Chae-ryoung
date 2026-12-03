-- À coller dans Supabase > SQL Editor > Run (une seule fois)

create table if not exists fusions (
  id bigint generated always as identity primary key,
  recette jsonb not null,
  titre text default '',
  auteur text default 'Anonyme',
  parent bigint,
  cree_le bigint not null,
  vignette text not null,
  demo boolean default false
);

create table if not exists carnets (
  nom text primary key,
  data jsonb not null
);

-- Accès public (site sans mot de passe) : tout le monde peut lire et ajouter
alter table fusions enable row level security;
alter table carnets enable row level security;

create policy "lire fusions"    on fusions for select using (true);
create policy "ajouter fusions" on fusions for insert with check (true);
create policy "lire carnets"    on carnets for select using (true);
create policy "ajouter carnets" on carnets for insert with check (true);
create policy "modifier carnets" on carnets for update using (true) with check (true);
