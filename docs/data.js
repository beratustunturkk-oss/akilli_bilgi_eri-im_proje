// Synthetic educational collection, not published academic papers.
const topics=[
['Yapay zekâ','makine öğrenmesi yapay zekâ model eğitim veri tahmin','denetimli öğrenme','sinir ağları','model değerlendirme'],
['Bilgi erişimi','arama motoru bilgi erişimi tf idf kosinüs benzerliği','ters dizin','sorgu işleme','doküman sıralama'],
['Robotik','robot sensör motor kontrol pid hareket','çizgi izleme','kinematik','geri besleme'],
['Veritabanı','veritabanı sql tablo sorgu indeks işlem','normalizasyon','ilişkisel model','işlem güvenliği'],
['Ağlar','bilgisayar ağları tcp udp paket iletişim','yönlendirme','gecikme','protokol'],
['Siber güvenlik','siber güvenlik şifreleme kimlik doğrulama erişim','ağ güvenliği','yetkilendirme','veri koruma'],
['Yazılım','yazılım mühendisliği test kod tasarım geliştirme','birim testi','nesne yönelimli tasarım','sürüm kontrolü'],
['Veri analizi','veri analizi istatistik grafik örneklem ölçüm','regresyon','görselleştirme','hipotez testi'],
['Mobil programlama','mobil uygulama arayüz flutter android durum','durum yönetimi','kullanıcı deneyimi','yerel depolama'],
['İşletim sistemleri','işletim sistemi süreç bellek zamanlama dosya','süreç yönetimi','sanal bellek','eşzamanlılık']];
const corpus=topics.flatMap(([category,words,...titles],i)=>titles.map((title,j)=>({id:String(i*3+j+1).padStart(3,'0'),category,title:category+' — '+title,text:words+'. '+title+' konusu temel kavramlar ve uygulama yöntemleri açısından incelenir. '+(j===0?words+' '+words:j===1?'Deneysel karşılaştırma ve örnek uygulamalar.':'Sınırlılıklar ve ölçüm sonuçları.')})));
if(typeof module!=='undefined')module.exports={corpus,topics};