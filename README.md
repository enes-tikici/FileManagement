# 📂 Advanced File Manager Pro

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

Modern, performanslı ve katmanlı mimari (Layered Architecture) prensipleriyle geliştirilmiş bir dosya yönetim arayüzü. 

---

## 🚀 Öne Çıkan Özellikler

* **🌳 Hiyerarşik Klasör Yapısı:** İç içe geçmiş klasörler arasında akıcı gezinme deneyimi.
* **🖼️ Smart Preview:** Resim dosyaları için anlık ve yüksek kaliteli modal önizleme.
* **🏗️ Layered Architecture:** Business logic ve UI tamamen birbirinden izole edildi.
* **📱 Ultra Responsive:** Tüm cihazlarda (Mobil, Tablet, Desktop) kusursuz görünüm.

---

## 🏗️ Proje Mimarisi (Tech Stack)

Bu proje sadece bir arayüz değil, ölçeklenebilir bir yapı üzerine kuruldu:

| Katman | Açıklama |
| :--- | :--- |
| **Context API** | Global state ve klasör ağacı yönetimi. |
| **Services** | API entegrasyonu ve veri servisleri katmanı. |
| **Queries** | Veri çekme mantığı ve asenkron operasyon yönetimi. |
| **Layouts** | Sayfa yerleşim şablonları (Dashboard/Content). |
| **Modals** | Dinamik modal yönetim sistemi. |

---

## 📁 Dosya Yapısı

```bash
src/
 ├── context/      # Global State Yönetimi
 ├── layouts/      # Sayfa Şablonları (Main/Auth)
 ├── modals/       # Dinamik Popup Yapıları
 ├── services/     # API & Veri Katmanı
 ├── queries/      # Data Fetching Logic
 ├── components/   # UI Parçaları
 └── assets/       # Stil ve Görseller
