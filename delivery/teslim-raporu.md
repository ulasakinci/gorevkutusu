# GörevKutusu
## Kişisel Görev Yönetimi Uygulaması

**Web Geliştirme — Yapay Zeka Proje Ödevi**  
**Teknolojiler:** ReactJS · Vite · Pure CSS · LocalStorage  
**Tarih:** 24 Ağustos 2026

![GörevKutusu uygulama ekranı](gorevkutusu-ekran.webp)

### Proje özeti

GörevKutusu, günlük görevleri tek bir çalışma alanında düzenlemek ve takip etmek için geliştirilmiş responsive bir React uygulamasıdır. Kullanıcı görev adı, açıklama, kategori, öncelik ve son tarih bilgilerini girerek yeni görev oluşturabilir. Görevler tarayıcının **LocalStorage** alanında saklandığı için sayfa yenilense dahi korunur.

### Uygulanan proje adımları

| Gereksinim | Uygulamadaki karşılığı |
|---|---|
| Ekleme | “Yeni görev” formu ile görev oluşturma |
| Listeleme | Görevlerin filtrelenebilir liste görünümü |
| Güncelleme | Her görev kartındaki düzenle butonu |
| Silme | Her görev kartındaki sil butonu |
| Durum yönetimi | Tamamlandı / devam ediyor işaretleme |
| Kütüphane | ReactJS |
| Stil yaklaşımı | Pure CSS, responsive tasarım |
| Veri saklama | Browser LocalStorage |

### Klasör yapısı

`client/src/components`, `client/src/pages`, `client/src/interfaces` ve `client/src/lib` klasörleriyle bileşen tabanlı yapı kurulmuştur. Uygulama Vite ile derlenebilir ve Netlify gibi statik yayın servislerine yüklenebilir.
