-- ============================================================================
-- 《BTC 短线与波段合约量化交易认知教材》多用户云笔记数据库初始化脚本
-- 使用方法：在 Supabase 控制台 -> SQL Editor -> New query 中粘贴并点击 Run
-- ============================================================================

-- 1. 创建笔记表（每条笔记强制绑定 Supabase Auth 用户 ID，级联删除）
create table if not exists public.book_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lang text not null default 'zh' constraint book_notes_lang_check check (lang in ('zh', 'en')),
  chapter_key text not null,
  chapter_title text not null default '',
  note_type text not null default 'notebook' constraint book_notes_note_type_check check (note_type in ('notebook', 'highlight')),
  quote_text text not null default '',
  quote_prefix text not null default '',
  quote_suffix text not null default '',
  highlight_color text not null default 'lime' constraint book_notes_highlight_color_check check (highlight_color in ('lime', 'cyan', 'magenta', 'amber')),
  title text not null default '',
  content text not null default '' check (char_length(content) <= 20000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. 按用户 + 语言 + 章节建立复合索引，保证中英文笔记隔离与按章分组极速响应
create index if not exists idx_book_notes_user_lang_chapter_updated
  on public.book_notes (user_id, lang, chapter_key, updated_at desc);

-- 3. 自动维护 updated_at 时间戳
create or replace function public.set_book_notes_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_book_notes_updated_at on public.book_notes;
create trigger trg_book_notes_updated_at
  before update on public.book_notes
  for each row
  execute function public.set_book_notes_updated_at();

-- 4. 显式授权：仅允许已登录用户（authenticated）通过 Data API 操作本表，彻底拒绝未登录访客（anon）
revoke all on table public.book_notes from anon;
grant select, insert, update, delete on table public.book_notes to authenticated;

-- 5. 开启行级安全策略（RLS）：数据库底层硬隔离，任何账号绝对只能读写自己的笔记
alter table public.book_notes enable row level security;

drop policy if exists "Users can view own notes" on public.book_notes;
create policy "Users can view own notes"
  on public.book_notes
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own notes" on public.book_notes;
create policy "Users can insert own notes"
  on public.book_notes
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own notes" on public.book_notes;
create policy "Users can update own notes"
  on public.book_notes
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own notes" on public.book_notes;
create policy "Users can delete own notes"
  on public.book_notes
  for delete
  using (auth.uid() = user_id);
