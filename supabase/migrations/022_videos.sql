-- =====================================================================
-- HaqqReason — Migration 022 : vidéos de la galerie du téléphone
-- À exécuter UNE SEULE FOIS, après 021_premium.sql :
-- Supabase > SQL Editor > New query > coller ce fichier > Run.
--
-- L'espace de stockage privé « fichiers » accepte désormais, en plus des PDF,
-- images et documents, les vidéos MP4, MOV et WebM (une vidéo TikTok
-- téléchargée, un film de l'appareil photo). Rien n'est retiré, rien n'est
-- effacé : la liste des types acceptés est seulement complétée.
-- La limite par fichier reste celle de l'espace (50 Mo, le plafond de l'offre
-- gratuite de Supabase) : une vidéo plus lourde est allégée dans le navigateur
-- avant l'envoi.
-- =====================================================================

update storage.buckets
set allowed_mime_types = (
  select array_agg(distinct t order by t)
  from unnest(coalesce(allowed_mime_types, array[]::text[]) || array['video/mp4', 'video/quicktime', 'video/webm']) as t
)
where id = 'fichiers'
  and allowed_mime_types is not null;

-- Vérification : la ligne affichée doit contenir video/mp4, video/quicktime et video/webm.
select id, file_size_limit, allowed_mime_types from storage.buckets where id = 'fichiers';
