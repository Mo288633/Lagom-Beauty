import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Privacy() {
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
          Gizlilik Politikası
        </h1>
        <p className="text-muted-foreground mb-8">Son güncelleme: 8 Aralık 2026</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">1. Giriş</h2>
            <p className="text-muted-foreground leading-relaxed">
              Lagom Beauty&apos;ye (&quot;biz,&quot; &quot;bizim&quot; veya &quot;bize&quot;) hoş geldiniz. Kişisel
              bilgilerinizi ve gizlilik hakkınızı korumaya kararlıyız. Bu Gizlilik Politikası, web sitemizi
              ziyaret ettiğinizde ve hizmetlerimizi kullandığınızda bilgilerinizi nasıl topladığımızı,
              kullandığımızı, paylaştığımızı ve koruduğumuzu açıklar.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">2. Topladığımız Bilgiler</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Aşağıdaki durumlarda bize doğrudan sağladığınız bilgileri toplarız:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Telefonla veya yüz yüze randevu aldığınızda</li>
              <li>Telefon, e-posta veya iletişim formuyla bize ulaştığınızda</li>
              <li>Bültenimize veya tanıtım e-postalarımıza abone olduğunuzda</li>
              <li>Sosyal medya sayfalarımızla etkileşime girdiğinizde</li>
              <li>Fiziksel salonumuzu ziyaret ettiğinizde</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              <strong>Kişisel Bilgiler:</strong> Ad, e-posta adresi, telefon numarası, randevu tercihleri,
              hizmet geçmişi ve ödeme bilgileri.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-2">
              <strong>Otomatik Toplanan Bilgiler:</strong> IP adresi, tarayıcı türü, cihaz bilgileri,
              ziyaret edilen sayfalar ve sitemizde geçirilen süre.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">3. Bilgilerinizi Nasıl Kullanırız</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Topladığımız bilgileri şu amaçlarla kullanırız:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Randevularınızı işlemek ve yönetmek</li>
              <li>Randevu onayları ve hatırlatmaları göndermek</li>
              <li>Hizmetlerimiz ve kampanyalarımız hakkında sizinle iletişim kurmak</li>
              <li>Web sitemizi ve hizmetlerimizi geliştirmek</li>
              <li>Ödemeleri işlemek ve dolandırıcılığı önlemek</li>
              <li>Yasal yükümlülüklere uymak</li>
              <li>Site kullanımını ve müşteri tercihlerini analiz etmek</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">4. Bilgi Paylaşımı ve Açıklama</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Kişisel bilgilerinizi satmayız. Bilgilerinizi şu taraflarla paylaşabiliriz:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>
                <strong>Hizmet Sağlayıcılar:</strong> İşletmemizi yürütmemize yardımcı olan üçüncü taraf
                şirketler (ödeme işlemcileri, e-posta hizmetleri, randevu sistemleri)
              </li>
              <li>
                <strong>Yasal Gereklilikler:</strong> Kanun gereği veya haklarımızı korumak için
              </li>
              <li>
                <strong>İş Devirleri:</strong> Birleşme, satış veya satın alma kapsamında
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">5. Veri Güvenliği</h2>
            <p className="text-muted-foreground leading-relaxed">
              Kişisel bilgilerinizi yetkisiz erişim, değiştirme, ifşa veya yok edilmeye karşı korumak için
              uygun teknik ve organizasyonel güvenlik önlemleri uygularız. Ancak internet üzerinden hiçbir
              iletim yöntemi %100 güvenli değildir ve mutlak güvenliği garanti edemeyiz.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">6. Gizlilik Haklarınız</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Türkiye&apos;nin KVKK&apos;sı (6698 sayılı Kanun) dahil geçerli veri koruma yasaları kapsamında
              aşağıdaki haklara sahip olabilirsiniz:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>
                <strong>Erişim:</strong> Hakkınızda tuttuğumuz kişisel bilgilerin bir kopyasını talep etmek
              </li>
              <li>
                <strong>Düzeltme:</strong> Yanlış veya eksik bilgilerin düzeltilmesini istemek
              </li>
              <li>
                <strong>Silme:</strong> Kişisel bilgilerinizin silinmesini talep etmek
              </li>
              <li>
                <strong>Çıkış:</strong> Pazarlama iletişimlerinden istediğiniz zaman abonelikten çıkmak
              </li>
              <li>
                <strong>Veri Taşınabilirliği:</strong> Verilerinizin taşınabilir formatta bir kopyasını istemek
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Bu haklarınızı kullanmak için info@lagombeautys.com adresine yazın veya 0530 285 42 18
              numarasını arayın.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">7. Çerezler ve İzleme Teknolojileri</h2>
            <p className="text-muted-foreground leading-relaxed">
              Web sitemizdeki deneyiminizi geliştirmek için çerezler ve benzer izleme teknolojileri kullanırız.
              Çerezleri tarayıcı ayarlarınızdan kontrol edebilirsiniz. Çerezleri kapatmanın site işlevlerini
              etkileyebileceğini unutmayın.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">8. Üçüncü Taraf Bağlantıları</h2>
            <p className="text-muted-foreground leading-relaxed">
              Sitemiz üçüncü taraf web sitelerine bağlantılar içerebilir. Bu dış sitelerin gizlilik
              uygulamalarından sorumlu değiliz. Herhangi bir kişisel bilgi vermeden önce onların gizlilik
              politikalarını incelemenizi öneririz.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">9. Çocukların Gizliliği</h2>
            <p className="text-muted-foreground leading-relaxed">
              Hizmetlerimiz 13 yaş altı bireyler için tasarlanmamıştır. Çocuklardan bilerek kişisel bilgi
              toplamayız. Bir çocuktan bilgi topladığımızı düşünüyorsanız lütfen hemen bizimle iletişime geçin.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">10. Bu Gizlilik Politikasındaki Değişiklikler</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz. Değişiklikleri bu sayfada yeni politikayı
              yayımlayarak ve &quot;Son güncelleme&quot; tarihini değiştirerek bildiririz. Bu politikayı
              periyodik olarak gözden geçirmenizi öneririz.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold mb-4">11. Bize Ulaşın</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bu Gizlilik Politikası veya gizlilik uygulamalarımız hakkında sorularınız varsa lütfen bize ulaşın:
            </p>
            <div className="bg-muted p-6 rounded-lg space-y-2">
              <p className="font-medium">Lagom Beauty</p>
              <p className="text-muted-foreground">Şehit Erdal Hamamcı Cad. No:4/I, Selçuklu</p>
              <p className="text-muted-foreground">03030 Afyonkarahisar, Türkiye</p>
              <p className="text-muted-foreground">Telefon: 0530 285 42 18</p>
              <p className="text-muted-foreground">E-posta: info@lagombeautys.com</p>
            </div>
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
