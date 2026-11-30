# AkademikSearch
**Akıllı Bilgi Erişim Sistemleri ve Metin Analitiği — Proje 3.1**
VSM, TF-IDF ve SMART ağırlıklandırma tabanlı Türkçe arama laboratuvarı.

## Çalıştırma
Python 3 ile repo kökünde: `python -m http.server 8000` ve http://localhost:8000/docs/ adresini açın. Node.js 18+ ile `node --test tests/engine.test.js` ve `node experiments/run.js`. Python testleri: `python -m unittest discover -s tests`.
## GitHub Pages
Settings → Pages → Deploy from a branch → main → /docs → Save. Yayın adresi Pages ayarlarında görünür. Site tamamen statiktir.
## Dosyalar
- docs/: arayüz, sentetik veri ve JS arama motoru
- src/: Python referans algoritması
- tests/: otomatik birim testleri
- experiments/: tekrarlanabilir deneyler
- REPORT.md: teknik rapor ve görev dağılımı taslağı
## Dürüstlük
30 özgün sentetik eğitim metni kullanılır; gerçek makale koleksiyonu değildir. Ekip üyeleri gerçek katkılarını kendi commit'leriyle göstermeli ve rapora kaydetmelidir. Başlangıç kodu AI desteğiyle hazırlanmıştır.

## Gerçek akademik deney
Arayüzde veri seti seçimi: Türkçe demo veya Cranfield (1.400 belge). `node experiments/cranfield.js` ile 225 sorgunun ölçümünü tekrar edin. `--save` sonuç JSON dosyasını yeniler. Kaynak ve eşleştirme açıklaması: docs/cranfield/SOURCE.md.
