# GörevKutusu — Kişisel Görev Yönetimi

GörevKutusu, günlük görevleri düzenlemek için hazırlanmış modern ve responsive bir React uygulamasıdır. Proje, Web Geliştirme / Yapay Zeka Proje yönergesindeki **ekle, listele, güncelle ve sil** işlemlerini uygular.

## Kullanılan teknolojiler

- ReactJS
- Vite
- Pure CSS
- Lucide React ikonları
- Browser LocalStorage

## Özellikler

Kullanıcı yeni görev ekleyebilir, görevleri listeleyebilir, başlık ve diğer bilgileri güncelleyebilir, görev silebilir ve görev durumunu tamamlandı/devam ediyor olarak değiştirebilir. Kategori, öncelik ve metin arama filtreleri de bulunmaktadır. Veriler tarayıcı LocalStorage alanında saklanır.

## Kurulum

```bash
pnpm install
pnpm dev
```

Üretim derlemesi için:

```bash
pnpm build
```

## Klasör yapısı

```text
client/src/
├── components/   # TaskCard ve TaskForm bileşenleri
├── interfaces/   # Görev sabitleri ve veri yardımcıları
├── lib/          # LocalStorage yardımcıları
├── pages/        # Sayfa bileşenleri için yapı
├── App.jsx
├── index.css
└── main.jsx
```

## Teslim

`delivery/gorevkutusu-teslim.pdf` dosyasında proje ekran görüntüsü ve ödev kapsam özeti bulunmaktadır.
