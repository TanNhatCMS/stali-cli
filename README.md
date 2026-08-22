# stali-cli 🚀

Công cụ dòng lệnh (CLI) tương tác cao cấp và trình quản lý cấu hình tự động cho **Stali API** (`https://api.stali.vn`), xây dựng bằng **TypeScript**, **Bun** và **React trong Terminal (Ink)** với validation an toàn bằng **Zod**.

---

## ✨ Tính Năng Nổi Bật

- 🎨 **Giao diện Terminal Sinh động**: Xây dựng bằng React Ink, logo ASCII Gradient rực rỡ, spinner mượt mà và menu điều hướng bằng phím mũi tên.
- 🔑 **Quản lý Token Thông minh**: Lưu trữ tại `~/.stali/config.json`, tự động xác thực token trực tiếp với Stali API.
- 📊 **Bảng giá & Model thời gian thực**: Xem danh sách toàn bộ model, chi tiết giá theo **Token (VNĐ/1M)** và theo **Lượt (VNĐ/lượt)**.
- 🔌 **Hỗ trợ Cấu hình 13 AI CLI Tools** (Tham chiếu chuẩn từ `9router`):
  - 🟧 **Claude Code** (`~/.claude/settings.json`)
  - 🟦 **Codex CLI** (`~/.codex/config.toml` & `~/.codex/auth.json`)
  - 🐾 **OpenClaw** (`~/.openclaw/config.json`)
  - 🔵 **DeepSeek TUI** (`~/.deepseek/config.toml`)
  - 🟣 **Qwen Code** (`~/.qwen/settings.json`)
  - 🟢 **OpenCode** (`~/.opencode/config.json`)
  - ⚡ **Kilo Code** (`~/.kilo/config.json`)
  - 🤖 **Droid CLI** (`~/.droid/config.json`)
  - 🧩 **Cline** (VS Code)
  - 🦘 **Roo Code** (VS Code)
  - ⚡ **Grok Build** (`~/.grok/config.toml`)
  - 👥 **Cowork** (`~/.cowork/settings.json`)
  - 🦀 **jcode** (`~/.jcode/config.toml`)
- 🛡️ **Sao lưu Timestamp An toàn**: Mọi file cấu hình trước khi patch đều được tự động sao lưu theo dạng: `<file>.<YYYYMMDD_HHmmss>.bak` (Ví dụ: `settings.json.20260821_170615.bak`).

---

## 🚀 Cài Đặt & Chạy Nhanh

### 1. Chạy trực tiếp qua Bun / Node
```bash
# Chạy tương tác (Interactive Wizard 5 Bước)
bun run src/index.ts

# Hoặc truyền token trực tiếp từ dòng lệnh
bun run src/index.ts --key sk-stali-your-api-key
```

### 2. Build thành binary bundle
```bash
bun run build
```

---

## 📖 Hướng Dẫn Sử Dụng

### 1. Luồng Tương Tác Chuẩn (`stali`)
Chỉ cần gõ:
```bash
stali
```
1. **Bước 1**: Nhập Stali API Token (nếu chưa có).
2. **Bước 2**: Xem bảng giá chi tiết các model AI.
3. **Bước 3**: Chọn ứng dụng cần cài đặt API (Claude Code, Codex CLI, Cả hai hoặc tool khác).
4. **Bước 4**: Chọn model AI mong muốn làm mặc định.
5. **Bước 5**: Tự động patch cấu hình & sao lưu an toàn!

### 2. Các Cờ Phụ trợ Nhanh (CLI Options)
```bash
# Xem nhanh bảng giá & model mà không cần chạy wizard
stali --models
# hoặc
stali ls

# Truyền nhanh token không cần gõ tay
stali --key sk-stali-...
# hoặc
stali -k sk-stali-...

# Xóa token đã lưu trong ~/.stali/config.json để đăng nhập lại
stali --reset
# hoặc
stali --logout

# Xem trợ giúp & phiên bản
stali --help
stali --version
```

---

## 🔒 Quy Cách Cấu Hình Của Các Tool Chính

### Claude Code
- **URL gốc:** `https://api.stali.vn`
- **File:** `~/.claude/settings.json`
- **Cấu hình:** Đặt `ANTHROPIC_BASE_URL="https://api.stali.vn"`, `ANTHROPIC_AUTH_TOKEN="<key>"`, tự động gỡ `ANTHROPIC_API_KEY` và bật `hasCompletedOnboarding: true`.

### Codex CLI
- **URL gốc:** `https://api.stali.vn/v1`
- **File config:** `~/.codex/config.toml` (Provider `stali`, `wire_api = "responses"`, base: `https://api.stali.vn/v1`).
- **File auth:** `~/.codex/auth.json` (Đặt `OPENAI_API_KEY="<key>"`, `auth_mode = "apikey"`).

---

## 🛠️ Phát Triển

```bash
# Cài đặt dependencies
bun install

# Typecheck & Linter
bun run typecheck

# Build ra dist/index.js
bun run build
```

---

## 📄 License
MIT © [Stali API](https://api.stali.vn)
