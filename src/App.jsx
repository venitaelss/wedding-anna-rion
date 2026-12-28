import React, { useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/assets/bermuara-wedding.mp3";
const MAPS_URL = "https://maps.app.goo.gl/BWMn5xEChk6XYxjv7";
const VENUE_NAME = "Taman Nirwana";
const VENUE_ADDRESS = "Jl. Taman Melati No. 27, Kota Anda";
const RSVP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby0B7rG9KkOqfcuuz9K1Teg_3bOerB84tymd1aNCPjIpLio7Nl3kywlttOmLXlG533tfw/exec";
const MY_RSVP_STORAGE_KEY = "anna_rion_my_rsvp_v1";

const COVER_BG = "/assets/a1.png";
const COUPLE_BG = "/assets/b1.png";
const DETAIL_BG = "/assets/c4.png";
const MAPS_BG = "/assets/m1.png";
const MAPS_PIN = "/assets/m2.png";
const STORY_BG = "/assets/d1.png";
const GALLERY_BG = "/assets/e4.png";
const GIFT_BG = "/assets/f2.png";
const RSVP_BG = "/assets/g1.png";
const CLOSING_BG = "/assets/h1.png";

const GIFT_ACCOUNTS = [
  {
    key: "bca",
    bank: "Bank BCA",
    accountNumber: "1234567890",
    holder: "a.n. Anna Putri",
  },
  {
    key: "mandiri",
    bank: "Bank Mandiri",
    accountNumber: "0987654321",
    holder: "a.n. Rion Pratama",
  },
];

const DETAIL_ICONS = {
  akad: "/assets/c1.png",
  ramah: "/assets/c2.png",
  resepsi: "/assets/c3.png",
};

const SCHEDULE = [
  {
    key: "akad",
    title: "Akad Nikah",
    date: "Rabu, 27 Januari 2027",
    time: "Pukul 08.00 – 09.30 WIB",
  },
  {
    key: "ramah",
    title: "Ramah Tamah",
    date: "Rabu, 27 Januari 2027",
    time: "Pukul 09.30 – 11.00 WIB",
  },
  {
    key: "resepsi",
    title: "Resepsi",
    date: "Rabu, 27 Januari 2027",
    time: "Pukul 11.00 – 14.00 WIB",
  },
];

const DRESS_SWATCHES = ["#8A9274", "#5A5F42", "#DFBE8E", "#D5A78A", "#7D93A1"];

const STORY_ITEMS = [
  {
    key: "meet",
    title: "PERTAMA BERTEMU",
    date: "12.12.2020",
    photo: "/assets/d6.jpg",
    badge: "/assets/d2.png",
    story: "Berawal dari obrolan singkat yang terasa terlalu cepat selesai, lalu perlahan menjadi tempat pulang.",
  },
  {
    key: "together",
    title: "MULAI BERSAMA",
    date: "14.02.2021",
    photo: "/assets/d8.jpg",
    badge: "/assets/d3.png",
    story: "Kami belajar saling memahami di hari-hari biasa—dari tawa kecil sampai rencana besar.",
  },
  {
    key: "forever",
    title: "SELAMANYA DIMULAI",
    date: "27.01.2027",
    photo: "/assets/d7.jpg",
    badge: "/assets/d4.png",
    story: "Kini kami melangkah ke babak baru, memohon doa restu untuk perjalanan seumur hidup.",
  },
];

const GALLERY_ITEMS = [
  { id: "shot-1", src: "/assets/e2.jpg", fallback: "/assets/d7.jpg", alt: "Potret Anna & Rion 1" },
  { id: "shot-2", src: "/assets/e1.jpg", fallback: "/assets/d8.jpg", alt: "Potret Anna & Rion 2" },
  { id: "shot-3", src: "/assets/e3.jpg", fallback: "/assets/d6.jpg", alt: "Potret Anna & Rion 3" },
];

function getGuestNameFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("to") || params.get("guest") || "";
    return raw.trim().slice(0, 60);
  } catch {
    return "";
  }
}

function usePerItemScrollReveal(trackRef, isOpened) {
  useEffect(() => {
    const rootEl = trackRef.current;
    if (!rootEl) return;

    const targets = Array.from(rootEl.querySelectorAll("[data-reveal]"));
    const sections = Array.from(rootEl.querySelectorAll("section"));

    if (!isOpened) {
      targets.forEach((el) => el.classList.remove("is-in"));
      sections.forEach((sec) => sec.classList.remove("is-active-sec"));
      return;
    }

    const revealIfInView = (el) => {
      const rect = el.getBoundingClientRect();
      const rootRect = rootEl.getBoundingClientRect();
      const isPolaroid = el.classList.contains("story-polaroid");
      const triggerLine = rootRect.bottom + (isPolaroid ? 48 : 12);
      if (rect.top <= triggerLine && rect.bottom >= rootRect.top - 16) {
        el.classList.add("is-in");
        return true;
      }
      return false;
    };

    const activateSectionBg = (sec) => {
      const rect = sec.getBoundingClientRect();
      const rootRect = rootEl.getBoundingClientRect();
      if (rect.top <= rootRect.bottom - 40 && rect.bottom >= rootRect.top + 40) {
        sec.classList.add("is-active-sec");
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-in");
                  observer.unobserve(entry.target);
                }
              });
            },
            {
              root: rootEl,
              threshold: 0.04,
              rootMargin: "48px 0px 48px 0px",
            }
          )
        : null;

    const secObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-active-sec");
                }
              });
            },
            {
              root: rootEl,
              threshold: 0.12,
            }
          )
        : null;

    targets.forEach((el) => {
      if (!revealIfInView(el) && observer) {
        observer.observe(el);
      }
    });

    sections.forEach((sec) => {
      activateSectionBg(sec);
      secObserver?.observe(sec);
    });

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        targets.forEach((el) => {
          if (!el.classList.contains("is-in") && revealIfInView(el)) {
            observer?.unobserve(el);
          }
        });
        sections.forEach(activateSectionBg);
      });
    };

    rootEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const initRaf = requestAnimationFrame(onScroll);

    return () => {
      cancelAnimationFrame(initRaf);
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      secObserver?.disconnect();
      rootEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [trackRef, isOpened]);
}

function SafeImg({ src, fallbackSrc = "", alt, className = "", style }) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedFallback(false);
    setBroken(false);
  }, [src]);

  if (broken || !currentSrc) return null;

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (!triedFallback && fallbackSrc) {
          setTriedFallback(true);
          setCurrentSrc(fallbackSrc);
        } else {
          setBroken(true);
        }
      }}
      className={className}
      style={style}
    />
  );
}

function SectionCouple() {
  return (
    <section className="sec-couple sec-scrim-couple" aria-label="Our Couple">
      <SafeImg src={COUPLE_BG} alt="Our Couple Anna & Rion" className="sec-couple-bg sec-bg-zoom" />

      <div className="sec-couple-copy font-serif-editorial">
        <p className="sec-couple-kicker rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          OUR COUPLE
        </p>
        <h2 className="sec-couple-title font-script rv-up" data-reveal style={{ transitionDelay: "100ms" }}>
          Anna <span className="sec-couple-amp font-brush">&amp;</span>
          <br />
          Rion
        </h2>
        <p className="sec-couple-caption rv-up" data-reveal style={{ transitionDelay: "200ms" }}>
          Two hearts,
          <br />
          one beautiful journey.
        </p>
      </div>
    </section>
  );
}

function SectionDetail() {
  return (
    <section className="sec-detail sec-scrim-editorial" aria-label="Detail dan Dress Code Acara">
      <SafeImg src={DETAIL_BG} alt="" className="sec-detail-bg sec-bg-zoom" />

      <div className="sec-detail-inner font-serif-editorial">
        <div className="detail-head rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          <span className="detail-dropcap">D</span>
          <h2 className="detail-heading">
            <span className="detail-heading-line">etail &amp;</span>
            <span className="detail-heading-line detail-heading-sub">ress Code Acara</span>
          </h2>
        </div>

        <p className="detail-subtitle rv-up" data-reveal style={{ transitionDelay: "90ms" }}>
          Rangkaian waktu
          <br />
          acara serta panduan busana kami
        </p>

        <div className="detail-list">
          {SCHEDULE.map((item, idx) => (
            <div
              key={item.key}
              className="detail-item rv-up"
              data-reveal
              style={{ transitionDelay: `${160 + idx * 90}ms` }}
            >
              <div className="detail-icon-col">
                <SafeImg src={DETAIL_ICONS[item.key]} alt={item.title} className="detail-icon" />
                {idx < SCHEDULE.length - 1 && <span className="detail-connector" />}
              </div>

              <div className="detail-meta">
                <p className="detail-item-title">{item.title}</p>
                <p className="detail-item-line">{item.date}</p>
                <p className="detail-item-line">{item.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="dresscode-box rv-up" data-reveal style={{ transitionDelay: "140ms" }}>
          <p className="dresscode-kicker">DRESS CODE</p>
          <p className="dresscode-name font-script">Semi Formal</p>
          <div className="dresscode-swatches">
            {DRESS_SWATCHES.map((hex) => (
              <button
                key={hex}
                type="button"
                className="swatch-dot"
                style={{ backgroundColor: hex }}
                title={`Warna dress code ${hex}`}
                aria-label={`Warna dress code ${hex}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionMaps() {
  return (
    <section className="sec-maps sec-scrim-maps" aria-label="Lokasi Acara">
      <SafeImg src={MAPS_BG} alt="Peta Lokasi Acara" className="sec-maps-bg sec-bg-zoom" />

      <div className="sec-maps-cta font-serif-editorial">
        <div className="maps-strip rv-up" data-reveal style={{ transitionDelay: "60ms" }}>
          <SafeImg src={MAPS_PIN} alt="" className="maps-strip-pin maps-pin-anim" />
          <div className="maps-strip-text">
            <p className="maps-strip-venue">{VENUE_NAME}</p>
            <p className="maps-strip-address">{VENUE_ADDRESS}</p>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="maps-strip-btn">
            Maps →
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionStory({ onOpenStory }) {
  return (
    <section className="sec-story sec-scrim-editorial" aria-label="Kisah Kami">
      <SafeImg src={STORY_BG} alt="" className="sec-story-bg sec-bg-zoom" />

      <div className="sec-story-inner font-serif-editorial">
        <div className="story-head rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          <p className="story-kicker font-script">Kisah</p>
          <h2 className="story-title">KAMI</h2>
        </div>

        <div className="story-stack">
          {STORY_ITEMS.map((item, idx) => {
            const isLeftLabel = idx % 2 === 1;
            return (
              <article
                key={item.key}
                role="button"
                tabIndex={0}
                aria-label={`Buka cerita ${item.title}`}
                onClick={() => onOpenStory(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenStory(idx);
                  }
                }}
                data-reveal
                className={`story-polaroid ${isLeftLabel ? "is-left rv-left" : "rv-right"}`}
                style={{ transitionDelay: `${40 + idx * 55}ms` }}
              >
                <SafeImg src={item.badge} alt="" className="story-badge" />

                <div className="story-side-label">
                  <span>
                    <span className="story-side-title">{item.title}</span>
                    <span className="story-side-date">{item.date}</span>
                  </span>
                </div>

                <div className="story-photo-frame">
                  <SafeImg src={item.photo} alt={item.title} className="story-photo" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionGallery({ onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = GALLERY_ITEMS[activeIdx] || GALLERY_ITEMS[0];

  return (
    <section className="sec-gallery sec-scrim-editorial" aria-label="Potret Kita">
      <SafeImg src={GALLERY_BG} fallbackSrc="/assets/e4.jpg" alt="" className="sec-gallery-bg sec-bg-zoom" />

      <div className="sec-gallery-inner font-serif-editorial">
        <div className="gallery-head rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          <p className="gallery-kicker font-script">Potret</p>
          <h2 className="gallery-title">KITA</h2>
        </div>

        <div className="gallery-rect-card rv-up" data-reveal style={{ transitionDelay: "100ms" }}>
          <button
            type="button"
            onClick={() => onOpenLightbox(activeIdx)}
            className="gallery-rect-frame gallery-rect-trigger"
            aria-label="Lihat foto ukuran penuh"
          >
            <SafeImg
              key={current.id}
              src={current.src}
              fallbackSrc={current.fallback}
              alt={current.alt}
              className="gallery-rect-img photo-fade"
            />
          </button>
          <div className="gallery-rect-meta">
            <span>
              0{activeIdx + 1} / 0{GALLERY_ITEMS.length}
            </span>
            <button type="button" onClick={() => onOpenLightbox(activeIdx)} className="gallery-zoom-link">
              Perbesar
            </button>
          </div>
        </div>

        <div className="gallery-strip rv-up" data-reveal style={{ transitionDelay: "190ms" }} role="tablist" aria-label="Pilih potret">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`gallery-thumb ${idx === activeIdx ? "is-active" : ""}`}
            >
              <SafeImg
                src={item.src}
                fallbackSrc={item.fallback}
                alt={item.alt}
                className="gallery-thumb-img"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionGift() {
  const [copiedKey, setCopiedKey] = useState("");

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.accountNumber);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = item.accountNumber;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedKey(item.key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === item.key ? "" : prev));
    }, 1800);
  };

  return (
    <section className="sec-gift sec-scrim-editorial" aria-label="Tanda Kasih">
      <SafeImg src={GIFT_BG} alt="" className="sec-gift-bg sec-bg-zoom" />

      <div className="sec-gift-inner font-serif-editorial">
        <div className="gift-head rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          <p className="gift-kicker font-script">Tanda</p>
          <h2 className="gift-title">KASIH</h2>
          <span className="gift-rule" aria-hidden="true" />
          <p className="gift-note">
            Doa restu Anda sudah cukup, jika berkenan berbagi tanda kasih, silakan melalui:
          </p>
        </div>

        <div className="gift-grid">
          {GIFT_ACCOUNTS.map((acc, idx) => (
            <div
              key={acc.key}
              className="gift-mini-card rv-up"
              data-reveal
              style={{ transitionDelay: `${100 + idx * 120}ms` }}
            >
              <div className="gift-bank">{acc.bank}</div>
              <div className="gift-number">{acc.accountNumber}</div>
              <div className="gift-holder">{acc.holder}</div>
              <button
                type="button"
                onClick={() => handleCopy(acc)}
                className="gift-copy-btn"
              >
                {copiedKey === acc.key ? "Tersalin ✓" : "Salin Rekening"}
              </button>
            </div>
          ))}
        </div>

        <p className={`gift-toast ${copiedKey ? "is-visible" : ""}`} role="status" aria-live="polite">
          {copiedKey ? `Nomor rekening ${copiedKey.toUpperCase()} disalin ke clipboard.` : ""}
        </p>
      </div>
    </section>
  );
}

function SectionRSVP({ initialName = "" }) {
  const [name, setName] = useState(initialName);
  const [guests, setGuests] = useState(1);
  const [attendance, setAttendance] = useState("Hadir");
  const [mySubmission, setMySubmission] = useState(() => {
    try {
      const raw = localStorage.getItem(MY_RSVP_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusText, setStatusText] = useState("");
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (initialName && !name && !mySubmission) setName(initialName);
  }, [initialName, name, mySubmission]);

  const handleEditSubmission = () => {
    if (!mySubmission) return;
    setName(mySubmission.name || "");
    setGuests(Number(mySubmission.guests) || 1);
    setAttendance(mySubmission.attendance || "Hadir");
    setStatusText("Silakan perbarui data lalu kirim ulang.");
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setStatusText("Isi nama lengkap terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    setStatusText("");

    const entry = {
      id: mySubmission?.id || `r-${Date.now()}`,
      name: cleanName,
      guests: Number(guests) || 1,
      attendance,
      updatedAt: new Date().toISOString(),
    };

    try {
      if (RSVP_SCRIPT_URL) {
        const body = new URLSearchParams({
          id: entry.id,
          name: entry.name,
          guests: String(entry.guests),
          attendance: entry.attendance,
          updatedAt: entry.updatedAt,
        });
        await fetch(RSVP_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body,
        });
      }

      setMySubmission(entry);
      try {
        localStorage.setItem(MY_RSVP_STORAGE_KEY, JSON.stringify(entry));
      } catch {}

      setName("");
      setGuests(1);
      setAttendance("Hadir");
      setStatusText(
        RSVP_SCRIPT_URL
          ? "Konfirmasi kehadiran Anda sudah tercatat."
          : "Tercatat lokal (URL Google Apps Script belum dipasang)."
      );
    } catch {
      setStatusText("Gagal mengirim, coba lagi ya.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="sec-rsvp sec-scrim-rsvp" aria-label="RSVP">
      <SafeImg src={RSVP_BG} fallbackSrc="/assets/g1.jpg" alt="" className="sec-rsvp-bg sec-bg-zoom" />

      <div className="sec-rsvp-inner font-serif-editorial">
        <div className="rsvp-framed-box rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          <div className="rsvp-framed-inner">
            <div className="rsvp-framed-head rv-up" data-reveal style={{ transitionDelay: "80ms" }}>
              <p className="rsvp-framed-kicker">KONFIRMASI</p>
              <h2 className="rsvp-framed-title">R S V P</h2>
              <span className="rsvp-framed-rule" aria-hidden="true" />
              <p className="rsvp-framed-sub">Anna &amp; Rion · 27.01.2027</p>
            </div>

            <form onSubmit={handleSubmit} className="rsvp-framed-form">
              <label className="rsvp-framed-field rv-up" data-reveal style={{ transitionDelay: "140ms" }}>
                <span>Nama Lengkap</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tulis nama Anda"
                  maxLength={80}
                  required
                />
              </label>

              <div className="rsvp-framed-grid rv-up" data-reveal style={{ transitionDelay: "200ms" }}>
                <div className="rsvp-framed-field">
                  <span>Tamu</span>
                  <div className="rsvp-framed-stepper">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label="Kurangi jumlah tamu"
                    >
                      −
                    </button>
                    <span>{guests}</span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(5, g + 1))}
                      aria-label="Tambah jumlah tamu"
                    >
                      +
                    </button>
                  </div>
                </div>

                <label className="rsvp-framed-field">
                  <span>Kehadiran</span>
                  <select value={attendance} onChange={(e) => setAttendance(e.target.value)}>
                    <option value="Hadir">Hadir</option>
                    <option value="Ragu-ragu">Ragu-ragu</option>
                    <option value="Tidak Hadir">Tidak Hadir</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="rsvp-framed-btn rv-up"
                data-reveal
                style={{ transitionDelay: "260ms" }}
              >
                {submitting ? "Mengirim..." : "Kirim Konfirmasi"}
              </button>

              {statusText && <p className="rsvp-framed-status">{statusText}</p>}
            </form>

            {mySubmission && (
              <div className="rsvp-framed-footer">
                <div className="rsvp-footer-copy">
                  <span>Tercatat</span>
                  <strong>
                    {mySubmission.name} · {mySubmission.guests} tamu · {mySubmission.attendance}
                  </strong>
                </div>
                <button type="button" onClick={handleEditSubmission} className="rsvp-edit-btn">
                  Ubah
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionClosing({ onBackToTop }) {
  return (
    <section className="sec-closing" aria-label="Penutup">
      <SafeImg
        src={CLOSING_BG}
        fallbackSrc="/assets/h1.jpg"
        alt="Gerbang taman Terima Kasih"
        className="sec-closing-bg sec-bg-zoom"
      />
      <div className="sec-closing-fade" aria-hidden="true" />

      <div className="sec-closing-inner font-serif-editorial">
        <div className="closing-lux-cartouche rv-up" data-reveal style={{ transitionDelay: "0ms" }}>
          <div className="closing-lux-inner">
            <p className="closing-lux-kicker rv-up" data-reveal style={{ transitionDelay: "80ms" }}>
              TERIMA KASIH
            </p>
            <div className="closing-lux-divider" data-reveal aria-hidden="true">
              <span />
              <i />
              <span />
            </div>
            <h2 className="closing-lux-names font-script rv-up" data-reveal style={{ transitionDelay: "150ms" }}>
              Anna <span className="closing-lux-amp font-brush">&amp;</span> Rion
            </h2>
            <p className="closing-lux-date rv-up" data-reveal style={{ transitionDelay: "210ms" }}>
              27 · 01 · 2027
            </p>
            <p className="closing-lux-note rv-up" data-reveal style={{ transitionDelay: "270ms" }}>
              Terima kasih atas doa, restu, &amp; kehadiran Anda.
            </p>
            <button
              type="button"
              onClick={onBackToTop}
              className="closing-lux-btn rv-up"
              data-reveal
              style={{ transitionDelay: "330ms" }}
            >
              Kembali ke Atas
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryModal({ index, onClose, onChangeIndex }) {
  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((index + 1) % STORY_ITEMS.length);
      if (e.key === "ArrowLeft") {
        onChangeIndex((index - 1 + STORY_ITEMS.length) % STORY_ITEMS.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, onClose, onChangeIndex]);

  if (index === null) return null;
  const item = STORY_ITEMS[index] || STORY_ITEMS[0];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="story-modal-card font-serif-editorial" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-top">
          <span className="story-modal-head">
            <SafeImg src={item.badge} alt="" className="story-modal-badge" />
            <span>{item.date}</span>
          </span>
          <button type="button" onClick={onClose} className="lightbox-close">
            Tutup ×
          </button>
        </div>

        <SafeImg src={item.photo} alt={item.title} className="story-modal-img" />

        <div className="story-modal-body">
          <h3 className="story-modal-title">{item.title}</h3>
          <p className="story-modal-copy">{item.story}</p>
        </div>

        <div className="lightbox-nav">
          <button
            type="button"
            onClick={() => onChangeIndex((index - 1 + STORY_ITEMS.length) % STORY_ITEMS.length)}
          >
            ← Sebelumnya
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((index + 1) % STORY_ITEMS.length)}
          >
            Berikutnya →
          </button>
        </div>
      </div>
    </div>
  );
}

function GalleryLightbox({ index, onClose, onChangeIndex }) {
  const swipeStartX = useRef(null);

  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((index + 1) % GALLERY_ITEMS.length);
      if (e.key === "ArrowLeft") {
        onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, onClose, onChangeIndex]);

  if (index === null) return null;
  const item = GALLERY_ITEMS[index] || GALLERY_ITEMS[0];

  const handlePointerDown = (e) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (swipeStartX.current === null) return;
    const deltaX = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (deltaX < -42) onChangeIndex((index + 1) % GALLERY_ITEMS.length);
    else if (deltaX > 42) onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
    >
      <div
        className="lightbox-card font-serif-editorial"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className="lightbox-top">
          <span>
            0{index + 1} / 0{GALLERY_ITEMS.length}
          </span>
          <button type="button" onClick={onClose} className="lightbox-close">
            Tutup ×
          </button>
        </div>
        <SafeImg src={item.src} fallbackSrc={item.fallback} alt={item.alt} className="lightbox-img" />
        <div className="lightbox-nav">
          <button
            type="button"
            onClick={() => onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
          >
            ← Sebelumnya
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((index + 1) % GALLERY_ITEMS.length)}
          >
            Berikutnya →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [guestName] = useState(() => getGuestNameFromUrl());
  const [isOpened, setIsOpened] = useState(false);
  const [dragY, setDragY] = useState(0);
  const startY = useRef(null);
  const trackRef = useRef(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [storyIdx, setStoryIdx] = useState(null);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioNotice, setAudioNotice] = useState("");

  usePerItemScrollReveal(trackRef, isOpened);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "metadata";
    const handleError = () => {
      setIsPlaying(false);
      setAudioNotice("File audio belum tersedia");
    };
    audio.addEventListener("error", handleError);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener("error", handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const playAudio = async () => {
    if (!audioRef.current) return;
    try {
      await audioRef.current.play();
      setIsPlaying(true);
      setAudioNotice("");
    } catch {
      setIsPlaying(false);
      setAudioNotice("Ketuk ♫ Play untuk memutar musik");
    }
  };

  const toggleAudio = async () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) await playAudio();
    else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const openInvite = async () => {
    setIsOpened(true);
    setDragY(0);
    await playAudio();
  };

  const scrollToTop = () => {
    trackRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onDown = (e) => {
    startY.current = e.clientY;
  };
  const onMove = (e) => {
    if (startY.current === null) return;
    const diff = e.clientY - startY.current;
    if (diff < 0) setDragY(Math.max(diff, -420));
  };
  const onUp = async () => {
    if (startY.current === null) return;
    const shouldOpen = dragY < -80;
    startY.current = null;
    if (shouldOpen) await openInvite();
    else setDragY(0);
  };

  return (
    <div className="outer-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Pinyon+Script&display=swap');
        .font-serif-editorial { font-family: 'Cormorant Garamond', Georgia, serif; font-variant-numeric: tabular-nums; }
        .font-script { font-family: 'Pinyon Script', cursive; font-weight: 400; }
        .font-brush { font-family: 'Alex Brush', cursive; font-weight: 400; }

        .outer-shell { min-height: 100dvh; width: 100%; background: #181a18; display: flex; align-items: center; justify-content: center; }
        .device-frame { --ui-scale: 1; position: relative; width: 100%; max-width: 100%; min-height: 100dvh; height: 100dvh; overflow: hidden; background: #F5EFE4; color: #24352B; }

        /* Frame HP hanya di PC non-touch */
        @media (min-width: 900px) and (hover: hover) and (pointer: fine) and (not (any-pointer: coarse)) {
          .outer-shell {
            padding: 28px 24px;
            background: radial-gradient(circle at top, #273129 0%, #141715 72%);
          }
          .device-frame {
            max-width: 520px;
            height: min(92dvh, 880px);
            min-height: 0;
            border-radius: 18px;
            border: 1px solid rgba(168, 142, 90, 0.35);
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          }
        }

        /* Di HP (termasuk Desktop Mode pada layar sentuh), paksa full-width */
        @media (any-pointer: coarse) {
          .outer-shell {
            padding: 0;
            background: #181a18;
          }
          .device-frame {
            max-width: 100%;
            width: 100%;
            height: 100dvh;
            border-radius: 0;
            border: none;
            box-shadow: none;
          }
        }

        /* Skala proporsional khusus HP saat Desktop Mode (viewport lebar tapi pointer sentuh) */
        @media (pointer: coarse) and (min-width: 700px) {
          .device-frame {
            --ui-scale: 1.45;
          }

          .story-stack,
          .gallery-rect-card,
          .gallery-strip,
          .rsvp-framed-box,
          .gift-grid,
          .closing-lux-cartouche,
          .maps-strip,
          .lightbox-card,
          .story-modal-card {
            max-width: min(88vw, 720px);
          }

          .cover-title { font-size: calc(48px * var(--ui-scale)); }
          .cover-kicker, .cover-date { font-size: calc(13px * var(--ui-scale)); }
          .cover-guest { max-width: 70vw; font-size: calc(12.5px * var(--ui-scale)); }

          .sec-couple-title { font-size: calc(42px * var(--ui-scale)); }
          .sec-couple-caption { font-size: calc(14px * var(--ui-scale)); }

          .detail-dropcap { font-size: calc(58px * var(--ui-scale)); }
          .detail-heading { font-size: calc(20px * var(--ui-scale)); }
          .detail-item-title { font-size: calc(15.5px * var(--ui-scale)); }
          .detail-item-line, .detail-subtitle { font-size: calc(13.5px * var(--ui-scale)); }
          .detail-icon, .detail-icon-col { width: calc(52px * var(--ui-scale)); height: calc(52px * var(--ui-scale)); }

          .story-photo, .story-side-label { height: calc(122px * var(--ui-scale)); }
          .story-badge { width: calc(40px * var(--ui-scale)); height: calc(40px * var(--ui-scale)); }
          .gallery-rect-frame { height: calc(248px * var(--ui-scale)); }
          .gallery-thumb-img { height: calc(74px * var(--ui-scale)); }
          .story-modal-img { height: calc(196px * var(--ui-scale)); }

          .gift-number { font-size: calc(21px * var(--ui-scale)); }
          .rsvp-framed-title { font-size: calc(27px * var(--ui-scale)); }
          .rsvp-framed-field input,
          .rsvp-framed-field select,
          .rsvp-framed-stepper span { font-size: calc(13.5px * var(--ui-scale)); height: calc(34px * var(--ui-scale)); }
          .rsvp-framed-btn, .gift-copy-btn { height: auto; padding: 12px 20px; font-size: calc(10.5px * var(--ui-scale)); }

          .audio-btn { font-size: calc(12px * var(--ui-scale)); padding: 12px 20px; }
        }

        .device-frame button:focus-visible,
        .device-frame a:focus-visible,
        .device-frame input:focus-visible,
        .device-frame select:focus-visible,
        .device-frame article[role="button"]:focus-visible {
          outline: 2px solid #7A6338;
          outline-offset: 2px;
        }
        .invite-track {
          height: 100%;
          width: 100%;
          overflow-y: auto;
          overflow-x: hidden;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .invite-track::-webkit-scrollbar { display: none; }

        /* Animasi reveal & background seragam di semua section */
        .sec-bg-zoom {
          transform: scale(1.045);
          transition: transform 1300ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        section.is-active-sec .sec-bg-zoom {
          transform: scale(1);
        }

        [data-reveal].rv-up {
          opacity: 0;
          transform: translateY(18px) scale(0.99);
          transition: opacity 680ms cubic-bezier(0.22, 1, 0.36, 1), transform 720ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        [data-reveal].rv-left {
          opacity: 0;
          transform: translateX(-16px) scale(0.99);
          transition: opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        [data-reveal].rv-right {
          opacity: 0;
          transform: translateX(16px) scale(0.99);
          transition: opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        [data-reveal].is-in {
          opacity: 1;
          transform: translate(0, 0) scale(1);
        }

        .closing-lux-divider span {
          width: 12px;
          transition: width 660ms cubic-bezier(0.22, 1, 0.36, 1) 140ms;
        }
        .closing-lux-divider.is-in span { width: 38px; }

        .maps-pin-anim {
          transform: translateY(-8px) scale(0.95);
          opacity: 0.35;
          transition: transform 580ms cubic-bezier(0.22, 1, 0.36, 1) 100ms, opacity 520ms ease 100ms;
        }
        .maps-strip.is-in .maps-pin-anim {
          transform: translateY(0) scale(1);
          opacity: 1;
        }

        @keyframes photoFade {
          from { opacity: 0.55; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .photo-fade { animation: photoFade 280ms cubic-bezier(0.22, 1, 0.36, 1); }

        @keyframes swipeBounce {
          0%, 100% { transform: translateY(0); }
          22% { transform: translateY(-9px); }
          40% { transform: translateY(-1px); }
          56% { transform: translateY(-5px); }
          74% { transform: translateY(0); }
        }
        @keyframes arrowHop {
          0%, 100% { transform: translateY(0); }
          22% { transform: translateY(-5px); }
          40% { transform: translateY(0); }
          56% { transform: translateY(-3px); }
        }
        .cover-swipe { animation: swipeBounce 2.2s cubic-bezier(0.34, 1.4, 0.64, 1) infinite; }
        .cover-swipe-arrow { font-size: 13px; line-height: 1; animation: arrowHop 2.2s cubic-bezier(0.34, 1.4, 0.64, 1) infinite; }

        @media (prefers-reduced-motion: reduce) {
          [data-reveal], .maps-pin-anim, .sec-bg-zoom, .gift-toast { opacity: 1 !important; transform: none !important; transition: none !important; }
          .closing-lux-divider span { width: 38px !important; transition: none !important; }
          .photo-fade, .cover-swipe, .cover-swipe-arrow { animation: none !important; }
        }

        .invite-track > section { position: relative; }
        .sec-scrim-couple::after,
        .sec-scrim-editorial::after,
        .sec-scrim-maps::after,
        .sec-scrim-rsvp::after,
        .cover-wrap::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }
        .sec-scrim-couple::after {
          background: linear-gradient(
            180deg,
            rgba(245, 239, 228, 0) 64%,
            rgba(245, 239, 228, 0.90) 80%,
            rgba(245, 239, 228, 0.99) 100%
          );
        }
        .sec-scrim-editorial::after {
          background: linear-gradient(180deg, rgba(245, 239, 228, 0.16) 0%, rgba(245, 239, 228, 0.14) 55%, rgba(24, 34, 27, 0.14) 100%);
        }
        .sec-scrim-maps::after {
          background: linear-gradient(180deg, rgba(24, 34, 27, 0.08) 0%, rgba(24, 34, 27, 0.18) 70%, rgba(24, 34, 27, 0.50) 100%);
        }
        .sec-scrim-rsvp::after {
          background: linear-gradient(180deg, rgba(24, 34, 27, 0.16) 0%, rgba(24, 34, 27, 0.14) 55%, rgba(24, 34, 27, 0.28) 100%);
        }

        .cover-wrap { position: relative; width: 100%; height: 100%; }
        .cover-wrap::after {
          background: linear-gradient(180deg, rgba(245, 239, 228, 0.08) 0%, rgba(245, 239, 228, 0.38) 38%, rgba(245, 239, 228, 0.12) 72%, rgba(245, 239, 228, 0.48) 100%);
        }
        .cover-img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; }
        .cover-hero { position: absolute; left: 0; right: 0; top: 32%; z-index: 2; padding: 0 24px; text-align: center; color: #24352B; pointer-events: none; text-shadow: 0 1px 10px rgba(247, 243, 234, 0.9); }
        .cover-kicker { font-size: 11px; font-weight: 600; letter-spacing: 0.28em; text-transform: uppercase; color: #354238; }
        .cover-title { font-size: 48px; line-height: 1.05; margin: 6px 0 0; color: #24352B; }
        .cover-amp { display: inline-block; font-size: 30px; line-height: 1; margin: 0 6px; transform: translateY(-2px); }
        .cover-date { font-size: 13px; font-weight: 500; letter-spacing: 0.22em; margin-top: 12px; color: #354238; }
        .cover-guest { font-size: 12.5px; font-style: italic; margin: 10px auto 0; max-width: 280px; color: #2F3C32; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .cover-swipe { position: absolute; left: 0; right: 0; bottom: 26px; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 3px; background: transparent; border: none; color: #2F3C32; text-shadow: 0 1px 8px rgba(247, 243, 234, 0.95); cursor: pointer; }

        .sec-couple { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #F5EFE4; }
        .sec-couple-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center top; pointer-events: none; z-index: 0; }
        .sec-couple-copy { position: absolute; left: 0; right: 0; top: 84%; transform: translateY(-50%); z-index: 2; padding: 0 28px; text-align: center; color: #2B372D; pointer-events: none; text-shadow: 0 1px 10px rgba(245, 239, 228, 0.95); }
        .sec-couple-kicker { font-size: 11px; font-weight: 500; letter-spacing: 0.24em; color: #4A5248; }
        .sec-couple-title { font-size: 42px; line-height: 0.95; margin: 12px 0 0; color: #24352B; }
        .sec-couple-amp { display: inline-block; font-size: 26px; line-height: 1; margin-left: 4px; transform: translateY(-4px); }
        .sec-couple-caption { font-size: 14px; font-style: italic; font-weight: 400; line-height: 1.55; margin-top: 14px; color: #4A5248; }

        .sec-detail { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #F5EFE4; display: flex; align-items: center; }
        .sec-detail-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-detail-inner { position: relative; z-index: 2; width: 100%; padding: 94px 30px 136px; }
        .detail-head { display: flex; align-items: flex-start; justify-content: center; gap: 4px; text-shadow: 0 1px 10px rgba(245, 239, 228, 0.95); }
        .detail-dropcap { font-size: 58px; font-weight: 400; line-height: 0.84; color: #2B352D; letter-spacing: -0.02em; }
        .detail-heading { display: flex; flex-direction: column; font-size: 20px; font-weight: 400; line-height: 1.18; letter-spacing: 0.03em; margin: 1px 0 0; color: #2B352D; text-align: left; }
        .detail-heading-sub { margin-left: -2px; }
        .detail-subtitle { margin: 14px 0 24px; text-align: center; font-size: 14px; font-weight: 400; line-height: 1.48; letter-spacing: 0.02em; color: #545D54; text-shadow: 0 1px 8px rgba(245, 239, 228, 0.95); }
        .detail-list { display: flex; flex-direction: column; width: fit-content; margin: 0 auto; }
        .detail-item { display: flex; align-items: stretch; gap: 18px; }
        .detail-icon-col { display: flex; flex-direction: column; align-items: center; width: 52px; flex-shrink: 0; }
        .detail-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid rgba(168, 146, 98, 0.5);
          background: rgba(250, 246, 238, 0.86);
          pointer-events: auto;
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease, border-color 240ms ease;
        }
        .detail-item:hover .detail-icon {
          transform: scale(1.16);
          border-color: rgba(122, 99, 56, 0.85);
          box-shadow: 0 8px 18px rgba(36, 53, 43, 0.18);
        }
        .detail-connector { width: 1px; flex: 1; min-height: 20px; background: rgba(130, 122, 98, 0.55); }
        .detail-meta { padding: 1px 0 24px; text-align: left; text-shadow: 0 1px 8px rgba(245, 239, 228, 0.95); }
        .detail-item-title { font-size: 15.5px; font-weight: 600; line-height: 1.28; letter-spacing: 0.01em; margin: 0; color: #2B352D; }
        .detail-item-line { font-size: 13.5px; font-weight: 400; line-height: 1.45; letter-spacing: 0.01em; margin: 0; color: #4A544B; }
        .dresscode-box { margin-top: 6px; text-align: center; text-shadow: 0 1px 8px rgba(245, 239, 228, 0.95); }
        .dresscode-kicker { font-size: 10.5px; font-weight: 500; letter-spacing: 0.28em; margin: 0; color: #545D54; }
        .dresscode-name { font-size: 34px; line-height: 1.08; margin: 4px 0 0; color: #2B352D; }
        .dresscode-swatches { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 10px; }
        .swatch-dot {
          width: 20px;
          height: 20px;
          padding: 0;
          border-radius: 50%;
          border: 1px solid rgba(36, 53, 43, 0.24);
          cursor: pointer;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
        }
        .swatch-dot:hover,
        .swatch-dot:focus-visible {
          transform: scale(1.28);
          box-shadow: 0 5px 12px rgba(36, 53, 43, 0.22);
          outline: none;
        }

        .sec-maps { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #EAE4D8; }
        .sec-maps-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-maps-cta {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 52px;
          z-index: 2;
          display: flex;
          justify-content: center;
          padding: 0 20px;
        }
        .maps-strip {
          width: 100%;
          max-width: 350px;
          padding: 12px 14px;
          border-radius: 2px;
          background: rgba(248, 243, 233, 0.88);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(168, 142, 90, 0.55);
          box-shadow: 0 12px 28px rgba(24, 34, 27, 0.16);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .maps-strip-pin { width: 28px; height: 28px; object-fit: contain; flex-shrink: 0; pointer-events: none; }
        .maps-strip-text { flex: 1; min-width: 0; text-align: left; }
        .maps-strip-venue { margin: 0; font-size: 14px; font-weight: 600; color: #24352B; }
        .maps-strip-address {
          margin: 2px 0 0;
          font-size: 11px;
          color: #4A544B;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .maps-strip-btn {
          height: 32px;
          padding: 0 12px;
          display: inline-flex;
          align-items: center;
          border-radius: 2px;
          border: 1px solid rgba(168, 142, 90, 0.75);
          background: #4E5439;
          color: #F8F3E6;
          font-size: 11px;
          text-decoration: none;
          flex-shrink: 0;
          transition: background-color 160ms ease;
        }
        .maps-strip-btn:hover { background: #24352B; }

        .sec-story { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #F4EFE4; display: flex; align-items: center; }
        .sec-story-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-story-inner { position: relative; z-index: 2; width: 100%; padding: 132px 28px 122px; display: flex; flex-direction: column; align-items: center; }
        .story-head { text-align: center; margin-bottom: 24px; text-shadow: 0 1px 10px rgba(244, 239, 228, 0.98); }
        .story-kicker { font-size: 32px; line-height: 0.95; margin: 0; color: #2B352D; }
        .story-title { font-size: 27px; font-weight: 400; letter-spacing: 0.28em; line-height: 1.15; margin: 2px 0 0; color: #2B352D; }
        .story-stack { width: 100%; max-width: 440px; display: flex; flex-direction: column; align-items: center; gap: 22px; }
        .story-polaroid { position: relative; width: 100%; display: flex; flex-direction: row-reverse; align-items: center; gap: 8px; padding: 10px 8px 10px 10px; border-radius: 2px; background: rgba(248, 243, 233, 0.96); border: 1px solid rgba(168, 142, 90, 0.45); box-shadow: 0 8px 20px rgba(36, 53, 43, 0.08); cursor: pointer; }
        .story-polaroid.is-left { flex-direction: row; padding: 10px 10px 10px 8px; }
        .story-polaroid.is-in:hover { transform: translateY(-3px); border-color: rgba(122, 99, 56, 0.78); box-shadow: 0 12px 24px rgba(36, 53, 43, 0.14); }
        .story-photo-frame { flex: 1; min-width: 0; overflow: hidden; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.3); }
        .story-photo { display: block; width: 100%; height: 122px; object-fit: cover; pointer-events: none; transition: transform 320ms ease; }
        .story-polaroid:hover .story-photo { transform: scale(1.03); }
        .story-side-label { width: 22px; height: 122px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: #565D54; }
        .story-side-label > span { display: inline-flex; flex-direction: column; align-items: center; gap: 4px; transform: rotate(-90deg); white-space: nowrap; }
        .story-polaroid.is-left .story-side-label > span { transform: rotate(90deg); }
        .story-side-title { font-size: 7.5px; font-weight: 500; letter-spacing: 0.15em; line-height: 1; }
        .story-side-date { font-size: 7px; letter-spacing: 0.1em; line-height: 1; opacity: 0.85; }
        .story-badge { position: absolute; top: -16px; left: -11px; width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(248, 243, 233, 0.98); box-shadow: 0 3px 8px rgba(36, 53, 43, 0.14); pointer-events: none; z-index: 3; transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1); }
        .story-polaroid.is-left .story-badge { left: auto; right: -11px; }
        .story-polaroid:hover .story-badge { transform: scale(1.12); }

        .sec-gallery { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #F5EFE4; display: flex; align-items: center; }
        .sec-gallery-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-gallery-inner { position: relative; z-index: 2; width: 100%; padding: 120px 26px 172px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
        .gallery-head { text-align: center; text-shadow: 0 1px 10px rgba(245, 239, 228, 0.98); }
        .gallery-kicker { font-size: 30px; line-height: 0.95; margin: 0; color: #2B352D; }
        .gallery-title { font-size: 27px; font-weight: 400; letter-spacing: 0.26em; line-height: 1.15; margin: 2px 0 0; color: #2B352D; }
        .gallery-rect-card { width: 100%; max-width: 440px; padding: 8px 8px 10px; border-radius: 2px; background: rgba(248, 243, 233, 0.96); border: 1px solid rgba(168, 142, 90, 0.45); box-shadow: 0 8px 20px rgba(36, 53, 43, 0.08); }
        .gallery-rect-trigger { display: block; padding: 0; border: none; background: transparent; cursor: pointer; }
        .gallery-rect-frame { width: 100%; height: 248px; overflow: hidden; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.3); }
        .gallery-rect-img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; pointer-events: none; }
        .gallery-rect-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #4A544B; }
        .gallery-zoom-link { background: transparent; border: none; padding: 0; font-family: inherit; font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase; color: #7A6338; cursor: pointer; text-decoration: underline; }
        .gallery-strip { width: 100%; max-width: 440px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .gallery-thumb { padding: 4px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.35); background: rgba(248, 243, 233, 0.92); cursor: pointer; transition: border-color 180ms ease, background-color 180ms ease, transform 180ms ease; overflow: hidden; }
        .gallery-thumb:hover { transform: translateY(-2px); border-color: rgba(122, 99, 56, 0.65); }
        .gallery-thumb.is-active { border-color: rgba(122, 99, 56, 0.95); background: rgba(245, 239, 228, 1); transform: translateY(-2px); }
        .gallery-thumb-img { display: block; width: 100%; height: 74px; object-fit: cover; object-position: center 25%; pointer-events: none; }

        .sec-gift { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #F5EFE4; display: flex; align-items: center; justify-content: center; }
        .sec-gift-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-gift-inner { position: relative; z-index: 2; width: 100%; padding: 112px 26px 128px; display: flex; flex-direction: column; align-items: center; gap: 18px; }
        .gift-head { text-align: center; text-shadow: 0 1px 10px rgba(245, 239, 228, 0.98); }
        .gift-kicker { font-size: 32px; line-height: 0.95; margin: 0; color: #2B352D; }
        .gift-title { font-size: 26px; font-weight: 400; letter-spacing: 0.28em; line-height: 1.15; margin: 2px 0 0; color: #2B352D; }
        .gift-rule { display: block; width: 42px; height: 1px; margin: 10px auto 0; background: linear-gradient(90deg, transparent, #A88E5A, transparent); }
        .gift-note { margin: 10px auto 0; max-width: 280px; font-size: 13px; font-style: italic; line-height: 1.5; color: #4A544B; }
        .gift-grid { width: 100%; max-width: 316px; display: flex; flex-direction: column; gap: 12px; }
        .gift-mini-card { padding: 14px 16px; border-radius: 5px; background: rgba(248, 243, 233, 0.92); backdrop-filter: blur(6px); border: 1px solid rgba(168, 142, 90, 0.52); box-shadow: 0 6px 18px rgba(36, 53, 43, 0.08); text-align: center; display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .gift-bank { font-size: 10px; font-weight: 600; letter-spacing: 0.28em; text-transform: uppercase; color: #7A6338; }
        .gift-number { font-size: 21px; font-weight: 500; letter-spacing: 0.06em; color: #24352B; margin-top: 1px; }
        .gift-holder { font-size: 12.5px; font-style: italic; color: #4A544B; }
        .gift-copy-btn { margin-top: 7px; padding: 6px 16px; border-radius: 3px; border: 1px solid rgba(168, 142, 90, 0.75); background: linear-gradient(180deg, #646B4B 0%, #4E5439 100%); color: #F8F3E6; font-family: inherit; font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; transition: filter 160ms ease, transform 140ms ease; }
        .gift-copy-btn:hover { filter: brightness(1.06); }
        .gift-copy-btn:active { transform: scale(0.97); }
        .gift-toast { margin: 0; min-height: 24px; font-size: 11.5px; font-style: italic; color: #24352B; background: rgba(248, 243, 233, 0.92); padding: 4px 12px; border-radius: 3px; border: 1px solid rgba(168, 142, 90, 0.45); opacity: 0; transform: translateY(6px); transition: opacity 240ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1); pointer-events: none; }
        .gift-toast.is-visible { opacity: 1; transform: translateY(0); }

        .sec-rsvp { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #F5EFE4; display: flex; align-items: center; justify-content: center; }
        .sec-rsvp-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-rsvp-inner { position: relative; z-index: 2; width: 100%; padding: 56px 24px 96px; display: flex; justify-content: center; }
        .rsvp-framed-box { position: relative; width: 100%; max-width: 440px; padding: 6px; border-radius: 2px; background: rgba(248, 243, 233, 0.96); border: 1px solid rgba(168, 142, 90, 0.55); box-shadow: 0 8px 20px rgba(36, 53, 43, 0.08); }
        .rsvp-framed-inner { padding: 18px 18px 16px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.35); }
        .rsvp-framed-head { text-align: center; padding-bottom: 12px; border-bottom: 1px solid rgba(168, 142, 90, 0.28); }
        .rsvp-framed-kicker { margin: 0; font-size: 9.5px; letter-spacing: 0.34em; color: #7A6338; }
        .rsvp-framed-title { margin: 3px 0 0; font-size: 27px; font-weight: 400; letter-spacing: 0.3em; color: #24352B; }
        .rsvp-framed-rule { display: block; width: 42px; height: 1px; margin: 8px auto 6px; background: linear-gradient(90deg, transparent, #A88E5A, transparent); }
        .rsvp-framed-sub { margin: 0; font-size: 11.5px; font-style: italic; color: #545D54; }
        .rsvp-framed-form { padding-top: 16px; display: flex; flex-direction: column; gap: 14px; }
        .rsvp-framed-field { display: flex; flex-direction: column; gap: 3px; text-align: left; }
        .rsvp-framed-field > span { font-size: 9.5px; letter-spacing: 0.24em; text-transform: uppercase; color: #5A5F42; }
        .rsvp-framed-field input, .rsvp-framed-field select { width: 100%; height: 34px; padding: 0 2px; border: none; border-bottom: 1px solid rgba(168, 142, 90, 0.48); background: #F8F3E9; color: #24352B; font-family: inherit; font-size: 13.5px; outline: none; transition: border-color 180ms ease; }
        .rsvp-framed-field input:focus, .rsvp-framed-field select:focus { border-bottom-color: #24352B; }
        .rsvp-framed-grid { display: grid; grid-template-columns: 1fr 1.25fr; gap: 14px; align-items: end; }
        .rsvp-framed-stepper { height: 34px; border-bottom: 1px solid rgba(168, 142, 90, 0.48); display: flex; align-items: center; justify-content: space-between; }
        .rsvp-framed-stepper button { width: 24px; height: 24px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.5); background: rgba(255, 252, 245, 0.72); color: #24352B; font-size: 13px; cursor: pointer; transition: transform 140ms ease, background-color 140ms ease; }
        .rsvp-framed-stepper button:active { transform: scale(0.92); }
        .rsvp-framed-stepper span { font-size: 13.5px; font-weight: 600; }
        .rsvp-framed-btn { margin-top: 4px; width: 100%; height: 38px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.75); background: linear-gradient(180deg, #646B4B 0%, #4E5439 100%); color: #F8F3E6; font-family: inherit; font-size: 10.5px; letter-spacing: 0.26em; text-transform: uppercase; cursor: pointer; transition: transform 160ms ease, filter 160ms ease; }
        .rsvp-framed-btn:hover:not(:disabled) { filter: brightness(1.06); }
        .rsvp-framed-btn:active:not(:disabled) { transform: scale(0.98); }
        .rsvp-framed-btn:disabled { opacity: 0.65; cursor: default; }
        .rsvp-framed-status { margin: 0; font-size: 12px; font-style: italic; text-align: center; color: #354238; }
        .rsvp-framed-footer { margin-top: 14px; padding: 9px 12px; border-radius: 2px; border-top: 1px solid rgba(168, 142, 90, 0.35); background: rgba(245, 239, 228, 0.85); display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11.5px; color: #354238; }
        .rsvp-footer-copy { display: flex; flex-direction: column; text-align: left; }
        .rsvp-framed-footer span { font-style: italic; color: #7A6338; }
        .rsvp-edit-btn { flex-shrink: 0; padding: 4px 10px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.65); background: #F8F3E9; color: #24352B; font-family: inherit; font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; }

        .sec-closing { position: relative; width: 100%; min-height: 100%; overflow: hidden; background: #24352B; display: flex; align-items: center; justify-content: center; }
        .sec-closing-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; pointer-events: none; z-index: 0; }
        .sec-closing-fade {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(24, 34, 27, 0.34) 0%, rgba(24, 34, 27, 0.16) 50%, rgba(24, 34, 27, 0.40) 100%);
          pointer-events: none;
          z-index: 1;
        }
        .sec-closing-inner { position: relative; z-index: 2; width: 100%; padding: 0 28px; display: flex; justify-content: center; }
        .closing-lux-cartouche { width: 100%; max-width: 316px; padding: 6px; border-radius: 2px; background: rgba(248, 243, 233, 0.95); border: 1px solid rgba(168, 142, 90, 0.55); box-shadow: 0 8px 20px rgba(36, 53, 43, 0.14); text-align: center; color: #24352B; }
        .closing-lux-inner { padding: 18px 18px 16px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.35); }
        .closing-lux-kicker { margin: 0; font-size: 9.5px; font-weight: 600; letter-spacing: 0.36em; text-transform: uppercase; color: #7A6338; }
        .closing-lux-divider { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 8px auto 10px; }
        .closing-lux-divider span { height: 1px; background: rgba(168, 142, 90, 0.55); }
        .closing-lux-divider i { width: 5px; height: 5px; transform: rotate(45deg); background: #A88E5A; display: inline-block; }
        .closing-lux-names { margin: 0; font-size: 42px; line-height: 1; color: #24352B; }
        .closing-lux-amp { display: inline-block; font-size: 26px; margin: 0 3px; color: #8A713F; }
        .closing-lux-date { margin: 6px 0 0; font-size: 11px; letter-spacing: 0.3em; color: #5A5F42; }
        .closing-lux-note { margin: 8px 0 0; font-size: 12px; font-style: italic; color: #4A544B; }
        .closing-lux-btn { margin-top: 13px; padding: 6px 18px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.75); background: #4E5439; color: #F5EFE4; font-family: inherit; font-size: 9.5px; letter-spacing: 0.24em; text-transform: uppercase; cursor: pointer; transition: background-color 160ms ease, transform 140ms ease; }
        .closing-lux-btn:hover { background: #24352B; }
        .closing-lux-btn:active { transform: scale(0.97); }

        .audio-wrap { position: absolute; bottom: 16px; right: 16px; z-index: 40; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
        .audio-btn { border-radius: 999px; border: 1px solid rgba(36, 53, 43, 0.28); background: rgba(250, 246, 238, 0.95); color: #24352B; padding: 8px 14px; font-size: 12px; cursor: pointer; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.14); }
        .audio-notice { border-radius: 8px; background: rgba(24, 34, 27, 0.86); color: #F8F3E6; padding: 4px 10px; font-size: 11px; }

        .lightbox-backdrop { position: fixed; inset: 0; z-index: 60; background: rgba(16, 22, 18, 0.86); display: flex; align-items: center; justify-content: center; padding: 18px; }
        .lightbox-card, .story-modal-card { width: 100%; max-width: 360px; background: #F8F3E9; color: #24352B; border-radius: 2px; padding: 12px; border: 1px solid rgba(168, 142, 90, 0.65); }
        .lightbox-card { touch-action: pan-y; }
        .lightbox-top { display: flex; justify-content: space-between; align-items: center; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; margin-bottom: 8px; }
        .lightbox-close { background: transparent; border: none; color: #24352B; font-family: inherit; font-size: 12px; cursor: pointer; }
        .lightbox-img { display: block; width: 100%; max-height: 62dvh; object-fit: contain; border-radius: 2px; background: #181a18; }
        .story-modal-head { display: inline-flex; align-items: center; gap: 8px; }
        .story-modal-badge { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(168, 142, 90, 0.55); }
        .story-modal-img { display: block; width: 100%; height: 196px; object-fit: cover; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.35); }
        .story-modal-body { padding: 12px 2px 4px; text-align: center; }
        .story-modal-title { margin: 0; font-size: 15px; font-weight: 600; letter-spacing: 0.2em; color: #24352B; }
        .story-modal-copy { margin: 6px 0 0; font-size: 13.5px; font-style: italic; line-height: 1.5; color: #4A544B; }
        .lightbox-nav { display: flex; justify-content: space-between; gap: 10px; margin-top: 10px; }
        .lightbox-nav button { flex: 1; height: 34px; border-radius: 2px; border: 1px solid rgba(168, 142, 90, 0.7); background: #4E5439; color: #F8F3E6; font-family: inherit; font-size: 12px; cursor: pointer; }
      `}</style>

      <div className="device-frame">
        {isOpened && (
          <div className="audio-wrap font-serif-editorial">
            {audioNotice && <span className="audio-notice">{audioNotice}</span>}
            <button type="button" onClick={toggleAudio} className="audio-btn">
              {isPlaying ? "♫ Pause" : "♫ Play"}
            </button>
          </div>
        )}

        <main ref={trackRef} className="invite-track">
          <SectionCouple />
          <SectionDetail />
          <SectionMaps />
          <SectionStory onOpenStory={setStoryIdx} />
          <SectionGallery onOpenLightbox={setLightboxIdx} />
          <SectionGift />
          <SectionRSVP initialName={guestName} />
          <SectionClosing onBackToTop={scrollToTop} />
        </main>

        <StoryModal
          index={storyIdx}
          onClose={() => setStoryIdx(null)}
          onChangeIndex={setStoryIdx}
        />

        <GalleryLightbox
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />

        {!isOpened && (
          <div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="cover-wrap"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 30,
              transform: `translateY(${dragY}px)`,
              transition: startY.current === null ? "transform 350ms ease" : "none",
              userSelect: "none",
              touchAction: "none",
            }}
          >
            <img src={COVER_BG} alt="Cover Pernikahan Anna & Rion" className="cover-img" />

            <div className="cover-hero font-serif-editorial">
              <p className="cover-kicker">PERNIKAHAN</p>
              <h1 className="cover-title font-script">
                Anna <span className="cover-amp font-brush">&amp;</span> Rion
              </h1>
              <p className="cover-date">27 . 01 . 2027</p>
              {guestName && <p className="cover-guest">Kepada Yth. {guestName}</p>}
            </div>

            <button type="button" onClick={openInvite} className="cover-swipe">
              <span className="cover-swipe-arrow">^</span>
              <span className="font-serif-editorial" style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.08em" }}>
                Swipe Up
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}