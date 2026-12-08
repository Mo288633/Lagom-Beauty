import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-semibold text-primary">
            Lagom Beauty
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Ana Sayfaya Dön
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="mb-4 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.01em] md:text-5xl">
          Kullanım Koşulları
        </h1>
        <p className="text-muted-foreground mb-8">Son güncelleme: 8 Aralık 2026</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">1. Koşulların Kabulü</h2>
            <p className="text-muted-foreground leading-relaxed">
              Lagom Beauty (&quot;biz,&quot; &quot;bizim&quot; veya &quot;bize&quot;) hizmetlerine erişerek
              ve bunları kullanarak bu Kullanım Koşullarını kabul etmiş ve bunlara bağlı olmayı kabul etmiş
              sayılırsınız. Bu koşulları kabul etmiyorsanız lütfen hizmetlerimizi kullanmayın veya salonumuzu
              ziyaret etmeyin.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">2. Hizmetler</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Lagom Beauty, aşağıdakilerle sınırlı olmamak üzere lüks güzellik ve wellness hizmetleri sunar:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Jel manikür</li>
              <li>Cilt bakımı uygulamaları</li>
              <li>Kirpik lifting</li>
              <li>Lazer epilasyon</li>
              <li>G5 masaj, pasif jimnastik ve lenf drenajı</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Herhangi bir hizmeti önceden haber vermeksizin değiştirme, askıya alma veya sonlandırma hakkını
              saklı tutarız.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">3. Randevular ve Rezervasyonlar</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">3.1 Rezervasyon Gereklilikleri</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Randevular telefonla veya yüz yüze alınabilir. Rezervasyon sırasında doğru iletişim bilgileri
                  vermelisiniz. Herkese hizmet vermeyi reddetme hakkını saklı tutarız.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3.2 İptal Politikası</h3>
                <p className="text-muted-foreground leading-relaxed">
                  İptaller en az 24 saat önceden yapılmalıdır. Geç iptaller veya gelmeme durumunda hizmet
                  ücretinin %50&apos;sine kadar iptal ücreti uygulanabilir. Tekrarlayan gelmemeler, peşin ödeme
                  zorunluluğu veya gelecekteki rezervasyonların reddine yol açabilir.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3.3 Geç Kalmalar</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Lütfen randevunuza zamanında gelin. 15 dakikadan fazla gecikirseniz, diğer misafirleri
                  aksatmamak için randevunuzu yeniden planlamamız veya hizmet süresini kısaltmamız gerekebilir.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">4. Fiyatlandırma ve Ödeme</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">4.1 Fiyatlandırma</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Tüm fiyatlar Türk Lirası (₺) cinsindendir ve önceden haber verilmeksizin değiştirilebilir.
                  Web sitemizde, tanıtım materyallerinde veya salonda görünen fiyatlar başlangıç fiyatlarıdır;
                  hizmetin karmaşıklığına ve kullanılan ek ürünlere göre değişebilir.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">4.2 Ödeme Yöntemleri</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nakit ve başlıca kredi/banka kartlarını kabul ederiz. Aksi önceden kararlaştırılmadıkça ödeme
                  hizmet anında yapılır.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">4.3 Bahşiş</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Bahşiş hizmet fiyatlarına dahil değildir. Deneyiminizden memnun kaldığınızda bahşiş
                  takdir edilir.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">5. Sağlık ve Güvenlik</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">5.1 Misafir Sorumlulukları</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Uygulamaları etkileyebilecek alerji, cilt hassasiyeti, tıbbi durum veya ilaçları bildirmek
                  sizin sorumluluğunuzdadır. İlgili sağlık bilgisini açıklamamanız halinde olumsuz tepkilerden
                  sorumlu değiliz.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">5.2 Hijyen</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sıkı hijyen ve sterilizasyon protokollerine uyarız. Tüm aletler misafirler arasında uygun
                  şekilde temizlenir; mümkün olduğunca tek kullanımlık ürünler tercih edilir.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">5.3 Hizmetin Reddi</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Misafirin enfeksiyonu veya bulaşıcı bir durumu olduğuna inanıyorsak ya da hizmetin güvenli
                  olmayacağını düşünüyorsak hizmeti reddetme hakkını saklı tutarız.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">6. Sorumluluk ve Garantiler</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">6.1 Hizmet Garantisi</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Mükemmel hizmet ve kaliteli sonuç sunmaya çalışırız. Hizmetinizden memnun kalmazsanız lütfen
                  48 saat içinde bizi bilgilendirin; sorunu çözmek için çalışırız. Takdirimize bağlı olarak ücretsiz
                  düzeltme veya ayarlama sunabiliriz.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">6.2 Sorumluluk Sınırı</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yasaların izin verdiği en geniş ölçüde Lagom Beauty, hizmetlerimizin kullanımından kaynaklanan
                  dolaylı, arızi, özel, sonuçsal veya cezai zararlardan sorumlu değildir. Toplam sorumluluğumuz,
                  söz konusu belirli hizmet için ödediğiniz tutarı aşamaz.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">6.3 Kişisel Eşyalar</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Kayıp, çalınmış veya hasar görmüş kişisel eşyalardan sorumlu değiliz. Değerli eşyalarınızı
                  her zaman güvende ve yanınızda tutun.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">7. Davranış</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tüm misafirlerin ekibimize ve diğer misafirlere saygılı davranmasını bekleriz. Aşağıdaki durumlarda
              hizmeti reddetme veya salonumuzdan ayrılmalarını isteme hakkını saklı tutarız:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Personele veya diğer misafirlere hakaret, tehdit veya tacizde bulunmak</li>
              <li>Alkollü veya uyuşturucu etkisi altında olmak</li>
              <li>Politikalarımızı ihlal etmek veya salon ortamını bozmak</li>
              <li>Uygunsuz davranış sergilemek</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">8. Fikri Mülkiyet</h2>
            <p className="text-muted-foreground leading-relaxed">
              Web sitemizdeki metin, grafik, logo, görsel ve yazılım dahil tüm içerik Lagom Beauty&apos;nin veya
              lisans verenlerinin mülkiyetindedir ve telif hakkı ile marka yasalarıyla korunur. Yazılı iznimiz
              olmadan çoğaltamaz, dağıtamaz veya türev eserler oluşturamazsınız.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">9. Fotoğraf ve Sosyal Medya</h2>
            <p className="text-muted-foreground leading-relaxed">
              Salonumuzu ziyaret ederek, açıkça vazgeçmediğiniz sürece pazarlama ve tanıtım amaçlı
              fotoğraflanmayı kabul etmiş sayılırsınız. Çalışmalarımızın fotoğraflarını (kimlik bilgisi olmadan)
              web sitemizde ve sosyal medya kanallarımızda paylaşabiliriz. Fotoğraflanmak istemiyorsanız lütfen
              teknisyeninizi bilgilendirin.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">10. Hediye Kartları ve Kampanyalar</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">10.1 Hediye Kartları</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Hediye kartları iade edilemez ve yasaca zorunlu olmadığı sürece nakde çevrilemez. Kayıp veya
                  çalınmış hediye kartları değiştirilmez. Hediye kartlarının son kullanma tarihi yoktur.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">10.2 Kampanyalar</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Kampanya teklifleri, açıkça belirtilmedikçe diğer indirimlerle birleştirilemez. Kampanyaları
                  istediğimiz zaman değiştirme veya iptal etme hakkını saklı tutarız.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">11. Gizlilik</h2>
            <p className="text-muted-foreground leading-relaxed">
              Hizmetlerimizi kullanımınız ayrıca Gizlilik Politikamızla da düzenlenir. Kişisel bilgilerinizi
              nasıl topladığımızı, kullandığımızı ve koruduğumuzu anlamak için lütfen{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                Gizlilik Politikamızı
              </Link>{" "}
              inceleyin.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">12. Koşullarda Değişiklik</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu Kullanım Koşullarını istediğimiz zaman değiştirme hakkını saklı tutarız. Değişiklikler sitemize
              yayımlanır yayımlanmaz yürürlüğe girer. Değişikliklerden sonra hizmetlerimizi kullanmaya devam
              etmeniz, güncellenmiş koşulları kabul ettiğiniz anlamına gelir.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">13. Geçerli Hukuk</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu Kullanım Koşulları Türkiye Cumhuriyeti yasalarına göre yönetilir ve yorumlanır. Bu koşullardan
              veya hizmetlerimizi kullanımınızdan doğan uyuşmazlıklar Afyonkarahisar, Türkiye mahkemelerinde
              çözülür.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">14. Bölünebilirlik</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu Kullanım Koşullarının herhangi bir hükmü uygulanamaz veya geçersiz bulunursa, o hüküm gerekli
              minimum ölçüde sınırlandırılır veya çıkarılır; böylece koşullar diğer yönleriyle tam olarak
              yürürlükte kalır.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">15. İletişim Bilgileri</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu Kullanım Koşulları hakkında sorularınız varsa lütfen bize ulaşın:
            </p>
            <div className="bg-muted p-6 rounded-lg space-y-2">
              <p className="font-medium">Lagom Beauty</p>
              <p className="text-muted-foreground">Şehit Erdal Hamamcı Cad. No:4/I, Selçuklu</p>
              <p className="text-muted-foreground">03030 Afyonkarahisar, Türkiye</p>
              <p className="text-muted-foreground">Telefon: 0530 285 42 18</p>
              <p className="text-muted-foreground">E-posta: info@lagombeautys.com</p>
            </div>
          </section>

          <section className="bg-muted p-6 rounded-lg">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>Onay:</strong> Hizmetlerimizi kullanarak bu Kullanım Koşullarını okuduğunuzu,
              anladığınızı ve bunlara bağlı olmayı kabul ettiğinizi beyan etmiş sayılırsınız.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Lagom Beauty. Tüm hakları saklıdır.</p>
          <div className="flex justify-center gap-6 mt-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Kullanım Koşulları
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
