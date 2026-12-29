/**
 * Supabase 云笔记配置文件（已自动绑定至你的 Supabase 项目）
 *
 * 注：sb_publishable_* 是 Supabase 官方推荐的前端公开 Publishable Key，
 * 真正的数据隔离由数据库 RLS 策略 (select auth.uid()) = user_id 强制保障。
 */
window.BTC_BOOK_NOTES_CONFIG = {
  SUPABASE_URL: "https://jvkwgxbwkbmpxypbxqwe.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_4k_SXsD9rLNIpDgUd2t4nQ_RdvNsXu3",
  // 当用户输入纯用户名（不含 @）时自动拼接的虚拟邮箱后缀，勿随意改动否则已有账号需带旧后缀登录
  USERNAME_DOMAIN: "btcbook.local"
};
