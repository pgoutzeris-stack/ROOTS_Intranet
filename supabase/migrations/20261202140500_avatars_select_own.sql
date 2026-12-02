-- Profilbild nachschneiden scheiterte mit "Dafuer fehlt dir die Berechtigung".
-- upload(..., { upsert: true }) auf avatar.jpg/quelle.jpg braucht beim
-- Ueberschreiben eine SELECT-Policy; es gab nur INSERT/UPDATE/DELETE.
-- Live angewendet am 02.12.2026.
create policy avatars_select_own on storage.objects for select to authenticated
  using ((bucket_id = 'avatars'::text)
    and ((storage.foldername(name))[1] = (( select auth.uid() as uid))::text));
