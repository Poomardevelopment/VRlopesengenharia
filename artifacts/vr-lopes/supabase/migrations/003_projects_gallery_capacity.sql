alter table public.projects drop constraint if exists projects_images_check;

alter table public.projects
  add constraint projects_images_check
  check (cardinality(images) between 1 and 120);
