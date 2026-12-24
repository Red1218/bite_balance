-- search_foods took any substring, A to Z: "tea" found Idli (Steamed), "oats" Mutton (Goat Meat).
-- Now the text must start a word, and the best match comes first: the caller's own food of that
-- name, then an alias, then a library food of that name ("Milk" is "Milk (Whole, Cow)").
create or replace function public.search_foods(search_query text)
returns setof public.indian_foods
language sql stable
set search_path = public
as $$
  with q as (
    select regexp_replace(lower(trim(search_query)), 's$', '') as word,
           '\m' || regexp_replace(trim(search_query), '([^[:alnum:][:space:]])', '\\\1', 'g') as pattern
  )
  select f.*
  from public.indian_foods f, q
  where (f.is_verified or f.user_id = auth.uid())
    and (f.name ~* q.pattern
         or exists (select 1 from public.food_aliases a where a.food_id = f.id and a.alias ~* q.pattern))
  order by
    case
      when regexp_replace(lower(trim(split_part(f.name, '(', 1))), 's$', '') = q.word
        then case when f.user_id is not null then 0 else 2 end
      when exists (select 1 from public.food_aliases a
                   where a.food_id = f.id and regexp_replace(lower(a.alias), 's$', '') = q.word) then 1
      else 3
    end,
    (f.user_id is not null) desc,
    f.name;
$$;

-- Plain "rice" and "dal" mean the cooked dish; without these they'd match the raw grain.
insert into public.food_aliases (alias, food_id)
select v.alias, f.id
from (values ('Rice', 'White Rice (CookedBasmati)'), ('Dal', 'Dal Tadka')) v(alias, food)
join public.indian_foods f on f.name = v.food and f.is_verified
on conflict do nothing;
