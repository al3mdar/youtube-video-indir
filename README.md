# StreamSave 🎥

YouTube videolarını ve ses dosyalarını indirmek için geliştirilmiş, modern, hızlı ve kullanıcı dostu bir web uygulaması.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🚀 Özellikler

*   **Format Desteği:** Videoları **MP4** veya sadece ses olarak **MP3** formatında indirme.
*   **Akıllı Ayna (Smart Mirror) Sistemi:** Uygulama, arka planda birden fazla API sunucusu (Mirror) ile haberleşir. Bir sunucu yanıt vermezse otomatik olarak diğerine geçiş yapar (Failover), böylece kesintisiz hizmet sağlar.
*   **Anlık Önizleme:** Link yapıştırıldığı anda video başlığı, küçük resmi (thumbnail), süresi ve yazar bilgisi otomatik olarak çekilir.
*   **Modern UI/UX:** Tailwind CSS ile hazırlanmış şık, karanlık mod (Dark Mode) uyumlu ve responsive arayüz.
*   **İlerleme Simülasyonu:** Kullanıcıya işlemin durumu hakkında görsel geri bildirim veren animasyonlu durum çubukları.
*   **Türkçe Dil Desteği:** Tamamen Türkçe arayüz.

## 🛠 Teknoloji Yığını

Bu proje aşağıdaki teknolojiler kullanılarak geliştirilmiştir:

*   **Framework:** React 19
*   **Dil:** TypeScript
*   **Stil:** Tailwind CSS
*   **İkonlar:** Lucide React
*   **Derleyici:** Vite (Varsayılan yapı)

## 🔌 API ve Servisler

Uygulama tamamen Frontend (istemci taraflı) çalışır ve herhangi bir Backend sunucusuna ihtiyaç duymaz. Gücünü halka açık API'lerden alır:

1.  **Metadata (Bilgi Çekme):** `noembed.com` kullanılarak YouTube video başlığı ve görselleri alınır.
2.  **Medya İşleme (İndirme):** [Cobalt](https://cobalt.tools/) altyapısını kullanan çeşitli mirror sunucuları kullanılır.
    *   *Birincil:* `co.wuk.sh`
    *   *Yedekler:* `api.cobalt.tools`, `cobalt.uwu-network.tech` vb.

## 📂 Proje Yapısı

```text
/
├── index.html              # HTML Giriş noktası
├── index.tsx               # React Render noktası
├── App.tsx                 # Ana uygulama ve durum yönetimi
├── types.ts                # TypeScript arayüz tanımları
├── utils/
│   └── helpers.ts          # API istekleri, Regex ve Smart Mirror mantığı
└── components/
    ├── FormatSelector.tsx  # MP4/MP3 seçim bileşeni
    ├── VideoPreview.tsx    # Video detay kartı
    └── ProcessingStatus.tsx # İlerleme çubuğu ve indirme butonu
```

## 📦 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

1.  **Projeyi indirin:**
    Dosyaları bilgisayarınıza kaydedin.

2.  **Bağımlılıkları yükleyin:**
    Terminali proje klasöründe açın ve şu komutu girin:
    ```bash
    npm install
    ```

3.  **Uygulamayı başlatın:**
    ```bash
    npm run dev
    ```

## ⚠️ Yasal Uyarı

Bu proje eğitim ve demo amaçlı geliştirilmiştir. Halka açık ve ücretsiz API servislerini kullanır. İndirilen içeriklerin telif hakları ilgili içerik oluşturuculara aittir. YouTube Hizmet Koşullarına ve telif hakkı yasalarına uymak kullanıcının sorumluluğundadır.
