-- 020_waitlist.sql — Liste d'attente Éco-Preuve (formulaire www.ecopreuve.fr)
-- À exécuter manuellement sur le projet Supabase eco-preuve, après validation.
-- Écriture uniquement via la route serveur /api/liste (clé secrète, contourne RLS).
-- RLS activé, aucune policy : anon et authenticated n'ont aucun accès.

create table if not exists public.waitlist (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  nom              text not null check (char_length(nom) between 1 and 120),
  email            text not null check (char_length(email) between 3 and 254),
  type_evenement   text not null check (type_evenement in ('festival','concert','foire','sport','reception','prestataire','autre')),
  taille           text not null check (taille in ('moins-1000','1000-5000','plus-5000','nsp')),
  ville            text not null check (char_length(ville) between 1 and 120),
  paiement         text not null check (paiement in ('oui-49','oui-99','oui-149','peut-etre','non')),
  consentement     boolean not null check (consentement = true),
  consentement_at  timestamptz not null default now(),
  source           text not null default 'www.ecopreuve.fr' check (char_length(source) <= 80)
);

comment on table public.waitlist is 'Inscriptions liste d''attente / pilote (www.ecopreuve.fr). Conservation 24 mois.';

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);
create index if not exists waitlist_email_idx on public.waitlist (lower(email));

alter table public.waitlist enable row level security;
alter table public.waitlist force row level security;

revoke all on table public.waitlist from anon, authenticated;
grant insert on table public.waitlist to service_role;

-- Purge RGPD (24 mois), à planifier par exemple avec pg_cron :
-- delete from public.waitlist where created_at < now() - interval '24 months';
