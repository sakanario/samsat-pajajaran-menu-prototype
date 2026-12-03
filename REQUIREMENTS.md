# SADAYA – Web Requirements

**Project:** SADAYA (*Sarana Akses Digital Layanan Samsat Pajajaran*): a mobile landing page opened by scanning a QR code
**Client unit:** Samsat Induk Kota Bandung I (Samsat Pajajaran), Bale Asri Pusdai
**Partners shown in header:** Samsat Pajajaran, institutional emblem (to be confirmed), bank bjb
**Source:** WhatsApp coordination plus 2 design mockups (made with ChatGPT)
**Date:** 2026-12-03
**Status:** Draft, Phase 1 (prototype for demo)

---

## 1. Background & Goals

- The client wants a **QR code** that opens a **mobile landing page** right away, showing the SADAYA service menu.
- The first use is a **demo for Pak Kaban** (head of the agency). The page needs to be live and working before the full content is ready.
- The client is still preparing the content (*materi*). Menu pages can hold placeholder content until it arrives.
- More landing-page menus will be added later ("nanti ada beberapa menu baru buat landing page").

## 2. Phasing

| Phase | Scope |
|---|---|
| **Phase 1 – Prototype (now)** | QR code, a landing page with the full menu grid and footer, the FAQ page (content is ready), placeholder pages for the other menus, working WhatsApp link |
| **Phase 2 – Content** | Fill each menu with the client's final content |
| **Phase 3 – Expansion** | New menus the client adds later; integration with the existing Samsat Pajajaran / P3D website |

## 3. Functional Requirements

### FR-1 QR Code Access
- Make a QR code that points to the landing page URL.
- It must scan with the default camera on Android and iOS.
- Provide the QR as a high-resolution PNG and SVG for printing.
- The URL should stay the same over time, so printed QR codes keep working when content changes.

### FR-2 Landing Page (Home), see mockup 1
Layout from top to bottom:

1. **Header banner**
   - Logo strip: Samsat Pajajaran, institutional emblem, bank bjb (on an ornamental Sundanese-style frame)
   - Title: **SAMSAT PAJAJARAN**, subtitle: **Bale Asri Pusdai**
   - Background: photo of the Bale Asri Pusdai building
2. **Branding block**
   - Wordmark **SADAYA**
   - Tagline pill: *Sarana Akses Digital Layanan*
   - Sub-tagline: *Samsat Pajajaran*
3. **Menu grid** (3 columns × 2 rows, icon plus label per tile):

| # | Menu | Status | Notes |
|---|---|---|---|
| 1 | Persyaratan | Existing content | Requirements for each service |
| 2 | Layanan Samsat Pajajaran | Existing content | List of services |
| 3 | **Samsat Bale Asri Pusdai** | **NEW** | Holds the FAQ (see FR-3) |
| 4 | Jadwal Samsat Keliling | Existing content | Mobile Samsat schedule. Currently "not yet available" (see FAQ #6) |
| 5 | **Berita & Informasi** | **NEW** | News / announcements, not on the current site |
| 6 | Pengaduan & Apresiasi | Existing content | Complaints and appreciation |

4. **Footer action bar** (fixed or at the bottom, 3 actions):

| Action | Behavior |
|---|---|
| Hubungi Call Center | `tel:` link. **Number TBD** |
| WhatsApp Layanan | Opens WhatsApp chat with **0811-2230-1818**: `https://wa.me/6281122301818` |
| Kunjungi Website | Opens the official website. **URL TBD** (Samsat Pajajaran / P3D site?) |

### FR-3 Menu "Samsat Bale Asri Pusdai" (NEW), see mockup 2
- New menu/page on the Pajajaran website.
- **Correction from client:** the *Tanya Jawab* (FAQ) content goes **inside this menu**. It is not a separate top-level FAQ menu.
- Page heading: **TANYA JAWAB**, *Seputar Layanan*, *Samsat Induk Kota Bandung I Pajajaran – Bale Asri Pusdai*
- Show as Q&A cards (Q badge, question, A badge, answer). On mobile, stack Q above A (the mockup puts them side by side, which is too cramped on a phone).
- Answers may contain **bold** emphasis.

**FAQ content (from mockup, final wording to be confirmed by client):**

1. **Q:** Apakah pelayanan Samsat Pajajaran di Bale Asri Pusdai bersifat permanen atau sementara?
   **A:** Pelayanan Samsat Induk Kota Bandung I (Samsat Pajajaran) di Gedung Bale Asri Pusdai bersifat **permanen**.
2. **Q:** Apakah saat ini ada program pemutihan pajak kendaraan bermotor?
   **A:** Untuk saat ini, **belum terdapat rencana** pelaksanaan program pemutihan pajak kendaraan bermotor di Provinsi Jawa Barat. Untuk mendapatkan informasi dan perkembangan terbaru, Baraya dapat mengikuti media sosial resmi Samsat Pajajaran.
3. **Q:** Apakah pembayaran pajak kendaraan 5 tahunan dapat dilakukan di Samsat Pajajaran untuk kendaraan yang terdaftar di Samsat Soekarno-Hatta atau Kawaluyaan?
   **A:** Untuk saat ini, pembayaran pajak kendaraan 5 tahunan masih harus dilakukan di Samsat Induk tempat kendaraan tersebut terdaftar.
4. **Q:** Apakah Samsat Induk Kota Bandung I di Bale Asri Pusdai sudah melayani pembayaran pajak 5 tahunan untuk seluruh wilayah Samsat?
   **A:** Belum. Saat ini, pelayanan pajak kendaraan 5 tahunan di Samsat Induk Kota Bandung I, Gedung Bale Asri Pusdai, hanya melayani kendaraan yang terdaftar di wilayah Kota Bandung bagian barat.
5. **Q:** Apakah Gedung Eks Samsat Pajajaran masih beroperasional?
   **A:** Ya, Gedung Eks Samsat Pajajaran masih beroperasional dan tetap melayani pembayaran pajak kendaraan tahunan.
6. **Q:** Di mana masyarakat dapat mengetahui jadwal dan lokasi layanan Samsat Keliling?
   **A:** Untuk saat ini, jadwal terbaru layanan Samsat Keliling belum tersedia. Informasi jadwal dan lokasi pelayanan akan disampaikan melalui media sosial resmi Samsat Pajajaran setelah terdapat pembaruan.
7. **Q:** Apakah Samsat Digital Terminal Leuwipanjang melayani pembayaran pajak kendaraan 5 tahunan?
   **A:** Ya. Kendaraan yang terdaftar di wilayah Samsat Kota Bandung I (Pajajaran) masih dapat melakukan pembayaran pajak 5 tahunan di Samsat Digital Terminal Leuwipanjang.

> Typo fixed from the mockup: "Samsat Pajaajaran" → "Samsat Pajajaran" (FAQ #2).

The footer action bar from FR-2 also appears on this page.

### FR-4 Menu "Berita & Informasi" (NEW)
- New menu. Not on the current website.
- Phase 1: placeholder page ("Segera hadir" / coming soon).
- Phase 2: news list (title, date, thumbnail, short text) and a detail page. **Content source TBD** (manual entry, CMS, or social media embed).

### FR-5 Other Menus (Persyaratan, Layanan, Jadwal Samsat Keliling, Pengaduan & Apresiasi)
- Phase 1: placeholder pages with a back-to-home button.
- Phase 2: client content. Some may link to existing pages on the current website.

### FR-6 Contact Info Reference
- The client noted that the **WhatsApp Layanan number is not yet on the P3D website**, but it is on the Bapenda Jabar contact page: https://bapenda.jabarprov.go.id/hubungi-kami/ (all contact channels on one page).
- Use that page as the reference for the call center / contact information.

## 4. Non-Functional Requirements

### NFR-1 Mobile-first / Responsive
**Client question:** "Is this design safe to show on a phone screen? I just tried making it in ChatGPT."

**Answer / requirement:** The ChatGPT mockup works as a **visual reference**. It must be **rebuilt in HTML/CSS**, not used as one big image. The reasons:
- Text inside an image cannot be read by screen readers, cannot be searched, and blurs or becomes too small on small screens.
- Menu tiles and footer buttons must be real, tappable links.
- The phone frame and status bar in the mockup (10.24, battery, notch) are **not part of the design**.
- The page must work at widths from **360 px to 430 px** (common Android and iPhone) and degrade well on tablet and desktop (centered column, max width about 480 px).
- Tap targets at least 44×44 px. Body text at least 14–16 px. The FAQ answers in the mockup are too small and must be enlarged.
- Images (building photo, batik/mega-mendung ornaments) must be optimized (WebP, compressed) because users scan on mobile data.

### NFR-2 Performance
- First load under about 2–3 s on 4G. Total page weight target under 1 MB.

### NFR-3 Visual Identity
- Palette: royal blue (primary), yellow/gold (accent), white/light-blue background.
- Mega-mendung cloud ornaments on the header and footer.
- Rounded white cards with soft shadows for the menu tiles and FAQ cards.
- Bold italic sans-serif for the SADAYA and TANYA JAWAB headings.

### NFR-4 Maintainability
- Keep content (menu items, FAQ, contacts) separate from layout, for example in a JSON or data file, so the client's later content and new menus can be added without redesigning.

## 5. Assets Needed from Client

- [ ] Logo files (high-res / SVG): Samsat Pajajaran, institutional emblem, bank bjb
- [ ] Photo of Gedung Bale Asri Pusdai (high-res, usage rights)
- [ ] Call center phone number
- [ ] Official website URL for the "Kunjungi Website" button
- [ ] Final content for each menu
- [ ] Final approved FAQ wording
- [ ] Official social media links (FAQ answers send users there)
- [ ] Domain / hosting decision (subpage of the existing Pajajaran website, or standalone)

## 6. Open Questions

1. Where will this be hosted: a new page on the existing **Samsat Pajajaran / P3D website**, or a standalone microsite? ("Menu dibuat baru di website pajajaran" suggests the existing site.)
2. Should the WhatsApp number also be added to the P3D website's contact page?
3. Does "Berita & Informasi" need a CMS so the client can post updates, or is static content enough for now?
4. Should "Jadwal Samsat Keliling" link to social media until a schedule is available?
5. Which new menus are planned for later phases?
6. Deadline for the demo to Pak Kaban?

## 7. Phase 1 Acceptance Criteria

- [ ] Scanning the QR code on a phone opens the landing page.
- [ ] The landing page matches mockup 1 in layout and branding and renders cleanly at 360–430 px widths.
- [ ] All 6 menu tiles can be tapped. "Samsat Bale Asri Pusdai" shows the 7 FAQ items. The others show placeholders.
- [ ] WhatsApp button opens a chat with 0811-2230-1818.
- [ ] Call Center and Website buttons are wired up (or clearly marked TBD until the client provides the details).
