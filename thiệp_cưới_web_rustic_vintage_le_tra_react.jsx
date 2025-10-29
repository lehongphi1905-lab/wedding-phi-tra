import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Default export React component for a single-page wedding invite
// Built with Tailwind CSS utility classes
// Instructions:
// - Replace placeholder images in /public or import your own and set the src in the <img> tags
// - This component expects Tailwind to be available in the host project
// - To host as a static page, drop into a React app (Create React App / Vite) and render <WeddingInvite />

export default function WeddingInvite() {
  // Countdown target: 22 Nov 2025 10:00 (local time)
  const target = new Date("2025-11-22T10:00:00");
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [playing, setPlaying] = useState(false);

  function getTimeLeft() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  }

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  // Simulated RSVP handler (you can replace with API or Google Form integration)
  function handleRsvp(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());
    // For demo we just alert; replace this with fetch to your endpoint or Google Sheets integration
    alert(`Cảm ơn ${data.name}! Chúng tôi đã nhận RSVP: ${data.attend}`);
    e.target.reset();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-rose-200">
        {/* HERO */}
        <header className="grid md:grid-cols-2 gap-6 p-8 items-center">
          <div className="p-6">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-serif text-rose-800"
            >
              Lê Hồng Phi &nbsp; <span className="text-rose-600">♥</span> &nbsp; Nguyễn Thị Thu Trà
            </motion.h1>

            <p className="mt-3 text-sm text-rose-600">Trân trọng kính mời anh/chị/em/bạn đến chung vui cùng với 2 vợ chồng mình nhé</p>

            <div className="mt-6 inline-flex items-center gap-4">
              <div className="text-center p-4 bg-rose-50 rounded-lg shadow-sm">
                <div className="text-xs text-rose-500">Ngày</div>
                <div className="text-lg font-medium text-rose-700">22 Nov 2025</div>
              </div>

              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-xs text-rose-500">Giờ</div>
                <div className="text-lg font-medium text-rose-700">10:00</div>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  document.getElementById("main-scroll").scrollIntoView({ behavior: "smooth" });
                }}
                className="px-5 py-2 rounded-full bg-rose-700 text-white shadow-inner hover:brightness-95"
              >
                Xem chi tiết & RSVP
              </button>
            </div>

            {/* Countdown */}
            <div className="mt-6 inline-flex gap-3 items-center">
              <div className="p-3 bg-rose-50 rounded-lg text-center">
                <div className="text-xs text-rose-500">Còn</div>
                <div className="text-xl font-semibold text-rose-700">{timeLeft.days}</div>
                <div className="text-xs text-rose-500">ngày</div>
              </div>
              <div className="p-3 bg-white rounded-lg text-center">
                <div className="text-xs text-rose-500">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-rose-500">giờ</div>
              </div>
              <div className="p-3 bg-white rounded-lg text-center">
                <div className="text-xs text-rose-500">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-rose-500">phút</div>
              </div>
              <div className="p-3 bg-white rounded-lg text-center">
                <div className="text-xs text-rose-500">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-rose-500">giâу</div>
              </div>
            </div>

          </div>

          <div className="p-6 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.98 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md rounded-xl overflow-hidden shadow-lg border border-rose-100"
            >
              {/* Placeholder image - replace with bride/groom photo */}
              <img
                src="/placeholder-couple.jpg"
                alt="Cặp đôi"
                className="w-full h-72 object-cover"
              />
              <div className="p-4 bg-white">
                <div className="text-sm text-rose-500">Tiệc cưới</div>
                <div className="text-lg font-medium text-rose-700">22/11/2025 — 10:00</div>
                <div className="text-xs mt-1 text-rose-500">TPY Studio — (Nhà trai)</div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main id="main-scroll" className="p-8 border-t border-rose-50">
          <section className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-xl font-serif text-rose-800">Chi tiết buổi lễ</h2>
              <p className="mt-3 text-rose-600">Tiệc cưới sẽ diễn ra tại nhà trai — TPY Studio. Thời gian bắt đầu chính thức lúc 10:00. Vui lòng có mặt trước 15-30 phút để chương trình diễn ra thuận lợi.</p>

              <div className="mt-4 bg-rose-50 p-4 rounded-lg">
                <div className="text-sm text-rose-500">Địa chỉ</div>
                <a
                  href="https://www.google.com/maps/place/TPY+Studio/@20.9876934,106.0092178,17z/data=!3m1!4b1!4m6!3m5!1s0x3135a5ecae6d483b:0x9452670bc4723b90!8m2!3d20.9876884!4d106.0117981!16s%2Fg%2F11jsr8fxt6?entry=ttu&g_ep=EgoyMDI1MTAyNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noreferrer"
                  className="text-rose-700 font-medium hover:underline"
                >
                  TPY Studio — Xem bản đồ
                </a>

                <div className="mt-3">
                  {/* Embed map using coordinates */}
                  <iframe
                    title="map"
                    src="https://maps.google.com/maps?q=20.9876884,106.0117981&z=17&output=embed"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    loading="lazy"
                  />
                </div>
              </div>

            </div>

            <div>
              <h3 className="text-lg font-serif text-rose-800">RSVP — Xác nhận tham dự</h3>
              <form onSubmit={handleRsvp} className="mt-3 space-y-3 bg-white p-4 rounded-lg shadow-sm">
                <label className="block text-sm text-rose-600">Họ & tên</label>
                <input name="name" required className="w-full p-2 border rounded-md text-rose-700" />

                <label className="block text-sm text-rose-600">Tham dự?</label>
                <select name="attend" required className="w-full p-2 border rounded-md">
                  <option value="Có">Có</option>
                  <option value="Không">Không</option>
                  <option value="Chưa chắc">Chưa chắc</option>
                </select>

                <label className="block text-sm text-rose-600">Lời chúc / Ghi chú (tuỳ chọn)</label>
                <textarea name="message" rows={3} className="w-full p-2 border rounded-md" />

                <button type="submit" className="px-4 py-2 bg-rose-700 text-white rounded-full">Gửi RSVP</button>
              </form>

              <div className="mt-4 text-sm text-rose-600">Nếu bạn muốn gửi quà mừng bằng chuyển khoản, chúng tôi sẽ gắn mã QR và số tài khoản khi bạn xác nhận. / Nếu cần hướng dẫn đường đi, liên hệ: <span className="font-medium text-rose-700">Lê Hồng Phi</span></div>
            </div>
          </section>

          {/* GALLERY */}
          <section className="mt-8">
            <h3 className="text-xl font-serif text-rose-800">Khoảnh khắc của chúng tôi</h3>
            <p className="text-rose-600 text-sm mt-2">Bạn có thể kéo ảnh từ bộ sưu tập cá nhân để thay thế các placeholder phía dưới.</p>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <img src="/placeholder-1.jpg" alt="1" className="w-full h-40 object-cover rounded-md" />
              <img src="/placeholder-2.jpg" alt="2" className="w-full h-40 object-cover rounded-md" />
              <img src="/placeholder-3.jpg" alt="3" className="w-full h-40 object-cover rounded-md" />
              <img src="/placeholder-4.jpg" alt="4" className="w-full h-40 object-cover rounded-md" />
            </div>
          </section>

          {/* MUSIC & CONTROLS */}
          <section className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const audio = document.getElementById("bg-audio");
                  if (!audio) return;
                  if (audio.paused) {
                    audio.play();
                    setPlaying(true);
                  } else {
                    audio.pause();
                    setPlaying(false);
                  }
                }}
                className="px-4 py-2 rounded-full bg-rose-700 text-white"
              >
                {playing ? "Tạm dừng nhạc" : "Phát nhạc: Perfect - Ed Sheeran"}
              </button>

              <div className="text-sm text-rose-600">Gợi ý: bật âm lượng để nghe nhạc nền.</div>
            </div>

            <audio id="bg-audio" src="/perfect-ed-sheeran.mp3" loop />
          </section>

          {/* FOOTER */}
          <footer className="mt-8 py-6 text-center border-t border-rose-50">
            <div className="text-rose-600 text-sm">Thiệp cưới điện tử — Lê Hồng Phi & Nguyễn Thị Thu Trà • 22/11/2025</div>
            <div className="text-xs text-rose-500 mt-2">(Thay ảnh: đặt file ảnh vào /public và sửa src tương ứng; Thay nhạc: đặt file perfect-ed-sheeran.mp3 vào /public hoặc đổi src sang một URL hợp lệ.)</div>
          </footer>
        </main>
      </div>
    </div>
  );
}
