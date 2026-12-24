-- Cap free-text columns that had no limit, so one request can't store megabytes of text.
-- Generous on purpose: the longest values today are 86 chars (meal name) and 463 (chat).
alter table public.daily_meals     add constraint daily_meals_name_len     check (char_length(name) <= 200);
alter table public.saved_meals     add constraint saved_meals_name_len     check (char_length(name) <= 200);
alter table public.saved_meals     add constraint saved_meals_notes_len    check (char_length(notes) <= 2000);
alter table public.chat_messages   add constraint chat_messages_content_len check (char_length(content) <= 8000);
alter table public.profiles        add constraint profiles_name_len        check (char_length(name) <= 200);
alter table public.indian_foods    add constraint indian_foods_name_len    check (char_length(name) <= 200);
alter table public.food_aliases    add constraint food_aliases_alias_len   check (char_length(alias) <= 200);
alter table public.checklist_items add constraint checklist_items_name_len check (char_length(name) <= 200);
alter table public.checklist_items add constraint checklist_items_note_len check (char_length(note) <= 2000);
alter table public.checklist_checks add constraint checklist_checks_note_len check (char_length(note) <= 2000);
