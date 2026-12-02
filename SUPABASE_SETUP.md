# Configuration Supabase — guide rapide

La synchronisation est facultative; NutriSnap fonctionne hors ligne et localement sans Supabase. Les appels utilisent `fetch` REST/Auth avec l’URL du projet et la clé publique `anon` saisies dans **Profil → Synchronisation Supabase**. Ne placez jamais une clé `service_role` dans l’application.

## 1. Créer le projet

1. Créez un projet gratuit sur Supabase.
2. Dans **Project Settings → API**, copiez l’URL du projet et la clé `anon` publique.
3. Dans **Authentication → Providers → Email**, activez Email. Si la confirmation d’adresse est activée, confirmez l’e-mail avant connexion.
4. Dans **SQL Editor**, exécutez le SQL ci-dessous.

## 2. Table et politiques RLS

```sql
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

create policy "Users can read their own data"
on public.user_data for select to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their own data"
on public.user_data for insert to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their own data"
on public.user_data for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

Si vous avez déjà créé des politiques de même nom, supprimez-les ou adaptez les noms avant réexécution.

## 3. Connecter NutriSnap

1. Dans Profil, saisissez URL et clé anon et enregistrez.
2. Créez un compte avec e-mail et mot de passe ou connectez-vous.
3. Utilisez « Envoyer vers le cloud » et « Récupérer du cloud » au besoin. Une sauvegarde automatique est déclenchée après une modification quand la session de connexion est active.
4. La session d’authentification demeure en mémoire seulement dans l’onglet : reconnectez-vous après rechargement. Mot de passe et jeton ne sont pas exportés.

## Règle de synchronisation

Les données sont stockées dans une seule ligne par compte. Le choix local/cloud repose sur `updated_at` : la récupération ne remplace le local que si l’horodatage cloud est plus récent que le dernier horodatage cloud connu sur cet appareil. « Envoyer vers le cloud » est une action explicite qui remplace la ligne par l’état local actuel. Faites une sauvegarde JSON avant toute opération importante. Ce mécanisme n’est pas un système de résolution fine des conflits; le dernier état envoyé peut remplacer l’autre appareil.
