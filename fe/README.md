# UniNexus Frontend (SSR)

Frontend Server-Side Rendering cho UniNexus: Express 5 + EJS + Tailwind CSS v4 + Vanilla JS tối thiểu.
Đây là frontend duy nhất của dự án. Bản Next.js cũ được lưu trong git (commit `1dcbfbc`) và không còn trong thư mục làm việc.

## Chạy dự án

```bash
cd fe
npm install
npm run dev      # Tailwind watch + node --watch server.js
```

Hoặc chạy bản build:

```bash
cd fe
npm run css:build
npm start
```

Mở `http://127.0.0.1:3000`. Đổi cổng bằng biến môi trường `PORT` (mặc định 3000).

Từ thư mục gốc dự án có thể chạy `npm run dev`, `npm run build`, `npm start`.

## Cấu trúc

- `server.js` – khởi tạo Express, EJS, static assets, locals dùng chung, xử lý 404/500.
- `src/routes/public.js` – `/`, `/login`, `/login/forgot-password`, `/verify`.
- `src/routes/portal.js` – `/portal/...`:
  - Bảng tin & Học tập: `/feed`, `/feed/:postId`, `/schedule`, `/library`, `/search`.
  - Chợ Giáo trình: `/market`, `/market/:listingId`, `/market/history`.
  - Ghép nhóm & Mentor: `/mentor`, `/mentor/:listingId`, `/mentor/booking/:mentorId`.
  - Hỗ trợ Dự án: `/projects`, `/projects/:projectId`.
  - Review quanh trường: `/places`, `/places/:placeId`.
  - CLB & Career Hub: `/events`, `/events/:eventId`, `/careers/:jobId`.
  - AI: `/ai/study`, `/ai/speaking`, `/ai/writing`.
  - UniPoints: `/unipoints`, `/unipoints/rewards`.
  - Khác: `/profile`, `/settings`, `/create`, `/messages`, `/notifications`, `/support`, `/states`, `/loading`, `/admin/moderation`.
- `src/views/pages/*.ejs` – trang SSR; `src/views/partials/*.ejs` – head, header, sidebar, topbar, context panel.
- `src/data/mock.json` – dữ liệu mock; `src/data/store.js` – state demo trong bộ nhớ.
- `src/locales/vi.json` – toàn bộ chữ hiển thị trên giao diện.
- `src/lib/icons.js` – icon SVG nội tuyến.
- `public/js/app.js` – JS client tối thiểu: Dark/Light mode, lọc nhanh, tab, switch, toast, gửi form bằng fetch, thu âm micro cho mục AI.
- `src/styles/app.css` + `public/css/app.css` – Tailwind v4 và token màu light/dark.

## Lưu ý

- Không có backend, xác thực hay cơ sở dữ liệu thật. Form gửi lên server và trả thông báo "chưa được kết nối" (trừ bình luận và tin nhắn lưu tạm trong bộ nhớ).
- Trang `/portal/admin/moderation` dùng bố cục quản trị riêng; chỉ là giao diện mô phỏng, không có phân quyền thật.
- Bình luận và tin nhắn mới được lưu trong bộ nhớ của tiến trình server (mất khi khởi động lại).
- Thu âm micro dùng `MediaRecorder` của trình duyệt; cần chạy trên `localhost`/HTTPS và cấp quyền micro. Kết quả chấm điểm chỉ là mô phỏng từ server.
