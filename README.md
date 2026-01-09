React File Manager (Folder Structure & Preview)
Bu proje, karmaşık dosya ve klasör ağaçlarını yönetmek, klasörler arasında gezinmek ve dosya içeriklerini (resim vb.) önizlemek için geliştirilmiş, mimari odaklı bir React uygulamasıdır.

🏗️ Mimari Yapı
Proje, sürdürülebilirlik ve ölçeklenebilirlik için katmanlı bir mimari üzerine kurulmuştur:

Context API: Global uygulama state'i (aktif klasör, seçili dosya vb.) merkezi olarak yönetilir.

Queries (Data Fetching): Dosya ve klasör verileri, asenkron sorgu yapıları (örneğin TanStack Query veya custom fetcher) ile yönetilir.

Services: API istekleri ve veri işleme mantığı bileşenlerden soyutlanarak servis katmanında toplanmıştır.

Layouts: Uygulama, farklı sayfalar için ortak yerleşim düzenleri (Sidebar + Content) sunan bir layout sistemine sahiptir.

Modals: Klasör oluşturma veya detay görüntüleme gibi işlemler için global/lokal modal yönetimi mevcuttur.

✨ Özellikler
📂 Hiyerarşik Klasör Yapısı: Sınırsız derinlikte klasörleme ve gezinme desteği.

🖼️ Gelişmiş Resim Önizleme: Seçilen resim dosyalarını modal üzerinden yüksek çözünürlüklü görüntüleme.

🛠️ Modüler Mimari: Business logic (iş mantığı) ve UI (arayüz) tamamen ayrılmış durumda.

🎨 Custom Layouts: Uygulama genelinde tutarlı bir görünüm sağlayan yerleşim şablonları.