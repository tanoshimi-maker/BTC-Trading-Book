/**
 * Supabase 云笔记配置文件
 *
 * 请前往你的 Supabase 控制台 -> Project Settings -> API：
 * 1. 复制 Project URL 填入下方 SUPABASE_URL
 * 2. 复制 Project API keys 中的 anon / public 密钥填入下方 SUPABASE_ANON_KEY
 *    （注：anon key 设计上就是前端公开密钥，真正的数据隔离由数据库 RLS 策略 auth.uid() = user_id 强制保障）
 * 3. 在 Authentication -> Providers -> Email 中关闭 "Confirm email"，
 *    这样读者即可直接用“自定义账号 + 密码”秒级注册登录，无需收验证邮件。
 */
window.BTC_BOOK_NOTES_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  // 当用户输入纯用户名（不含 @）时自动拼接的虚拟邮箱后缀，勿随意改动否则已有账号需带旧后缀登录
  USERNAME_DOMAIN: "btcbook.local"
};
