alter table public.projects
  add column if not exists youtube_url text,
  add column if not exists tour_360_url text;

alter table public.projects
  drop constraint if exists projects_youtube_url_check,
  drop constraint if exists projects_tour_360_url_check;

alter table public.projects
  add constraint projects_youtube_url_check
  check (
    youtube_url is null
    or (
      char_length(youtube_url) between 1 and 2048
      and youtube_url ~ '^https://((www|m)\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)(/|$)'
    )
  ),
  add constraint projects_tour_360_url_check
  check (
    tour_360_url is null
    or (
      char_length(tour_360_url) between 1 and 2048
      and tour_360_url ~ '^https://'
    )
  );

comment on column public.projects.youtube_url is
  'URL do vídeo do projeto no YouTube; exibida como embed com domínio privacy-enhanced.';
comment on column public.projects.tour_360_url is
  'URL HTTPS externa do tour 360 do projeto; aberta em nova aba.';
