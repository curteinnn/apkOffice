-- Remove the Admin job title while preserving accounts with role ADMIN.
-- Review and run manually against the intended database.
START TRANSACTION;

UPDATE `user` AS u
JOIN `jabatan` AS j ON j.id = u.jabatan_id
SET u.jabatan_id = NULL
WHERE LOWER(TRIM(j.nama_normalized)) = 'admin'
   OR LOWER(TRIM(j.nama)) = 'admin';

DELETE FROM `jabatan`
WHERE LOWER(TRIM(nama_normalized)) = 'admin'
   OR LOWER(TRIM(nama)) = 'admin';

COMMIT;