# Teknik proje raporu — AkademikSearch
## 1. Amaç
Proje 3.1: VSM ve TF-IDF ile sıralı bilgi erişimi. Kullanıcı sorgusu ve belgeler aynı terim uzayında temsil edilir. Arayüz üç model ve L2 seçeneği sunar.
## 2. Veri ve yöntem
Demo 10 kategoride 30 sentetik eğitim metni kullanır. Bunlar yayınlanmış akademik makaleler değildir. Türkçe küçük harfe dönüştürme ve Unicode kelime ayrıştırma uygulanır. Her satır yalnızca mevcut terimleri saklayan sözlük biçiminde seyrek matristir. df, terimin bulunduğu belge sayısıdır; IDF=log10(N/df).
## 3. Algoritmalar
SMART üç karakteri TF, IDF ve normalizasyonu belirtir. n doğal frekans (IDF konumunda ağırlık yok), l=1+log10(tf), a=0.5+0.5*tf/max(tf), t=IDF, c=L2. ltc.ntc belgeye log TF ve IDF, sorguya doğal TF ve IDF uygular. nnc.atc belgede doğal TF ve IDF yok, sorguda artırılmış TF ve IDF kullanır. Baseline ntc.ntc her iki tarafa doğal TF*IDF uygular. Nokta çarpımı, iki vektör birim normluysa kosinüs benzerliğidir. Sıfır normlu vektörler güvenle işlenir. Normalizasyon kapalıysa uzun belgelerin tekrarları skoru yükseltebilir.
## 4. Mimari
docs/data.js veri; docs/engine.js seyrek vektör ve sıralama; docs/app.js arayüz; src/vsm.py Python referansı; experiments/run.js değerlendirme. Harici API veya ücretli servis gerekmez.
## 5. Deney tasarımı
On kategori sorgusu için ilk 10 sonuçta Precision@10, Recall@10 ve MAP@10 hesaplanır; kategori eşitliği alakalılık varsayımıdır. Her model hem normalizasyon açık hem kapalı denenir. Çalıştırma: node experiments/run.js. Bağımsız JavaScript hesaplamasıyla aynı koleksiyon ve formüller üzerinde elde edilen sonuçlar aşağıdadır. Repository testleri ayrıca çalıştırılmalıdır. Küçük ve sentetik veri gerçek dünya başarısını kanıtlamaz.
## 6. Ekip katkıları
Önerilen görevler: (A) veri ve Python vektör modeli, (B) JS sıralama ve SMART, (C) arayüz ve deneyler. Gerçek sorumlular ekip tarafından isimleriyle doldurulmalı, gerçek katkılar commit ve PR kayıtlarıyla belgelenmelidir. Yapay zekâ desteğiyle oluşturulan başlangıç kodu ekip tarafından incelenip doğrulanmalıdır.
## 7. Sınırlılıklar ve sonraki çalışma
Kök bulma, semantik eşleşme ve büyük ölçekli indeks optimizasyonu yoktur. Gerçek etiketli akademik koleksiyonla doğrulama önerilir.
## 8. Kaynak
Ders proje kataloğu, Proje 3.1, s. 6. Manning, Raghavan ve Schütze, Introduction to Information Retrieval, 2008, bölüm 6.

## 9. Deney sonuçları

| Model | L2 | P@10 | R@10 | MAP@10 |
|---|---|---:|---:|---:|
| ltc.ntc | Açık | 0.300 | 1.000 | 1.000 |
| ltc.ntc | Kapalı | 0.300 | 1.000 | 1.000 |
| nnc.atc | Açık | 0.300 | 1.000 | 1.000 |
| nnc.atc | Kapalı | 0.300 | 1.000 | 1.000 |
| basic | Açık | 0.300 | 1.000 | 1.000 |
| basic | Kapalı | 0.300 | 1.000 | 1.000 |

Kategori temelli sorgular kolaydır; eşit veya yakın sonuçlar modellerin eşdeğerliğini kanıtlamaz. Deney verisi ve sorgular experiments/results.json dosyasındadır.
