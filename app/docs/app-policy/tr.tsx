import { sharedMetadata } from '@/lib/shared-metadata';
import {
    PlayIcon,
    AppleIcon,
    CalendarIcon
} from "lucide-react";

export default function AppPolicyPage_Turkish() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Gizlilik Politikası ve Kullanım Koşulları</h1>
            <hr />
            <p>
                Burada belirtilen gizlilik politikası ve kullanım koşulları; Osman KOÇ'un Google Play Store ve IOS App Store'da yayınlanan bütün mobil uygulamaları için geçerlidir. Bu uygulamaları mobil cihazınıza yükleyerek, bu metinde yer alan gizlilik politikasını ve kullanım koşullarını kabul etmiş sayılırsınız. Bu koşulları kabul etmiyorsanız bu uygulamaları mobil cihazınıza yüklemeyiniz.
            </p>

            <ul className="list-disc pl-4 pt-2">
                <li>
                    Uygulamalarımız, ilgili uygulama maddesinde açıkça belirtilenler dışında size ait herhangi bir kişisel bilgiyi toplamaz ve sizden bu yönde bir talepte bulunmaz.
                </li>
                <li>
                    "Getmar" adlı uygulamada istenen konum izni, konuma yakın marketleri haritada göstermek amaçlıdır. Bu konum bilgisi hiçbir şekilde bir yere kayıt edilmez ve herhangi bir yerle paylaşım söz konusu değildir. Konum için izin verme zorunluluğu bulunmuyor, kullanıcı isterse konuma izin vermeyebilir. Konuma izin verilmediği veya kapalı olduğu taktirde program genel bir harita görünümü sunar.
                </li>
                <li>
                    "BabySleeper" uygulaması, aile ve çocuklar için geliştirilmiş, hiçbir veri tutmayan bir uygulama olmak üzere; Play Aile Politikası'na uyma taahhüdü var.
                </li>
                <li>
                    "Deprem Düdüğü (Whistle)" uygulaması, yardım amaçlı geliştirilmiş, her yaş grubuna uyan ve hiçbir veri tutmayan bir uygulama olmak üzere; Play Aile Politikası'na uyma taahhüdü var.
                </li>
                <li>
                    "Simple ToDo - Yapılacaklar" uygulaması kullanıcı verilerini (e-posta, şifre, yapılacak listesi) Google tarafından sunulan Firebase yapısında tutmaktadır. Veriler ne kısa ne de uzun süreli olarak işlenmemektedir. Kullanıcı cihaz bilgisi dahil olmak üzere, hiçbir kişisel veri tutulmamaktadır.
                </li>
                <li>
                    "Rastgele Alıntı ve Sözler" uygulaması içinde kullanıcı cihaz bilgisi dahil olmak üzere, hiçbir kişisel veri tutulmamaktadır.
                </li>
                <li>
                    "Dırdır" uygulaması, Firebase tarafından sağlanan anonim kimlik doğrulamayı kullanır; isim, e-posta adresi veya telefon numarası gibi herhangi bir kişisel bilgi toplanmaz. Görev verileri (başlık, not, tamamlanma durumu) ve isteğe bağlı kanıt fotoğrafları, yalnızca göreve dahil olan iki eşleştirilmiş kullanıcı tarafından erişilebilecek şekilde Firebase Firestore ve Storage'da saklanır. Yapılandırdığınız görev hatırlatmalarını iletmek amacıyla yalnızca bir cihaz bildirim tokeni saklanır. Reklam SDK'sı veya üçüncü taraf izleme aracı kullanılmamaktadır.
                </li>
                <li>
                    "Pafit – Salon Yönetimi" uygulaması, telefon numarası ile Firebase OTP doğrulaması kullanır. Hesap ve salon üyeliği yönetimi için telefon numarası, rol (kursiyer/eğitmen), görünen ad, isteğe bağlı profil fotoğrafı, paket, randevu, katılım/check-in kayıtları ve bildirim tercihleri saklanır. QR check-in için kamera izni yalnızca QR kodlarını taramak amacıyla kullanılır; kamera görüntüsü kaydedilmez. Push bildirim tokeni sadece paket, randevu ve operasyonel hatırlatmalar göndermek için saklanır. Veriler bağlı olunan salon/tenant kapsamında izole edilir. Hesap silme talebi oluşturulduğunda kişisel bilgiler kaldırılır; eğitim geçmişi ve paket kayıtları muhasebe veya yasal kayıt amaçlarıyla salon tarafından saklanabilir. Reklam SDK'sı veya üçüncü taraf izleme aracı kullanılmamaktadır.
                </li>
                <li>
                    "Math Puzzle / İşlem Bulmaca" oyunu Firebase kimlik doğrulama, App Check, Firestore ve Cloud Functions kullanır. Hesap kimliği, seçilen kullanıcı adı, avatar, ülke, dil, gönderilen bulmaca denemeleri, ilerleme, skorlar ve istek güvenliği kayıtları saklanır. Oyuncu e-posta ile hesap kurtarmayı seçerse Firebase bu e-posta adresini ve giriş bağlantılarını da işler. Sıralamada kullanıcı adları, hazır avatarlar ve skorlar görünür; seçilen ülke ve dahili hesap kimliği gösterilmez. Çevrim dışı oyun için ilerleme ve gönderilmeyi bekleyen skorlar cihazda da saklanır, hizmet kullanılabilir olduğunda eşitlenir. Oyuncular sıralama kaydını bildirebilir veya gizleyebilir ve hesaplarını uygulama içinden silebilir. Hesap silme, hesabı ve ilişkili sunucu kayıtları ile yerel profil ve ilerleme kayıtlarını kaldırır. Oyunun mevcut sürümünde reklam veya uygulamalar arası takip yoktur.
                </li>
                <li>
                    "Word Puzzle / Kelime Bulmaca" oyunu Firebase kimlik doğrulama, App Check, Firestore ve Cloud Functions kullanır. Hesap kimliği, seçilen kullanıcı adı, avatar, ülke, dil, gönderilen bulmaca denemeleri, ilerleme, skorlar ve istek güvenliği kayıtları saklanır. Oyuncu e-posta ile hesap kurtarmayı seçerse Firebase bu e-posta adresini ve giriş bağlantılarını da işler. Sıralamada kullanıcı adları, hazır avatarlar ve skorlar görünür; seçilen ülke ve dahili hesap kimliği gösterilmez. Çevrim dışı oyun için ilerleme ve gönderilmeyi bekleyen skorlar cihazda da saklanır, hizmet kullanılabilir olduğunda eşitlenir. Oyuncular sıralama kaydını bildirebilir veya gizleyebilir ve hesaplarını uygulama içinden silebilir. Hesap silme, hesabı ve ilişkili sunucu kayıtları ile yerel profil ve ilerleme kayıtlarını kaldırır. Oyunun mevcut sürümünde reklam veya uygulamalar arası takip yoktur.
                </li>
                <li>
                    "BabyAI" sanal bebek oyununda hesap yoktur; oyun ilerlemesi, takma ad, seçilen fotoğraflar ve üretilen görseller yalnızca cihazda saklanır. Fotoğraf eklemek isteğe bağlıdır. Ücretsiz seçenekte yüz cihazda kesilir. Oyuncu yapay zekâ karakterini satın alır ve açık rıza verirse fotoğrafın küçültülmüş bir kopyası karakter görselleri üretilmek üzere sunucumuz üzerinden OpenAI’a (ABD) gönderilir; sunucumuz fotoğraf veya görsel saklamaz, OpenAI API verilerini model eğitiminde kullanmaz ve en fazla 30 gün saklayabilir. Yüz verisi yalnızca göz, ağız ve aksesuar yerleşimi için kullanılır; kimlik tespiti yapılmaz, biyometrik şablon oluşturulmaz. Satın almalar Apple tarafından alınır; RevenueCat anonim müşteri kimliği, ürün, işlem numarası ve temel cihaz bilgilerini alır, sunucumuz anonim kimliği, işlem numarasını ve üretilen görsel sayısını saklar. İsteğe bağlı ödüllü reklamlar Google AdMob tarafından, çocuklara yönelik, G derecesinde ve kişiselleştirilmemiş olarak istenir; Google IP adresi, cihaz tanımlayıcıları ve reklam etkileşimi gibi teknik verileri işleyebilir. Uygulama, uygulamalar arası takip yapmaz. Çocuklar uygulamayı ebeveyn gözetiminde kullanmalıdır; bir çocuğun fotoğrafını yalnızca ebeveyni veya vasisi ekleyebilir ve satın almaları yetişkinler yapmalıdır. Cihazdaki tüm veriler Ayarlar’dan silinebilir; uygulamayı kaldırmak da siler.
                </li>
                <li>
                    "Varış Tahmini / RouteGuess" oyunu cihazda oynanır ve Google Firebase (Authentication, App Check, Cloud Firestore ve Cloud Functions; veriler Avrupa Birliği'nde saklanır) ile anonim bir misafir hesabı oluşturur; e-posta, şifre veya gerçek ad istenmez. Seçilen kullanıcı adı, avatar, ülke ve dil, Günlük tahminleri ve puanları ile isim bildirimleri veya oyuncu engellemeleri sunucuda saklanır. Kullanıcı adı, avatar, ülke ve Günlük puanları herkese açık sıralamada görünür. İstatistikler, seviye, seri ve son oynanan rotalar cihazda kalır. Reklam, analitik, çökme raporu veya takip yoktur; günlük hatırlatmalar yerel bildirimdir. Kullanım şartları: uygunsuz içeriğe ve kötü niyetli oyunculara sıfır tolerans uygulanır; hakaret, nefret, cinsellik, tehdit içeren veya başkasını taklit eden isimler, hile ve taciz yasaktır. Her oyuncu bir ismi bildirebilir veya bir oyuncuyu engelleyebilir; her bildirim ve engelleme 24 saat içinde ele alınır, kurala aykırı isim kaldırılır ve hesabı sıralamadan men edilir. Profil → Hesabı sil, hesabı ve sunucudaki verilerini kaldırır; uygulamayı açamıyorsanız kullanıcı adınızla e-posta göndererek silme talep edebilirsiniz. Apple'ın standart Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi de geçerlidir. Harita verisi © OpenStreetMap katkıcıları.
                </li>
            </ul>

            <p>
                Kaliteli ve yararlı uygulamalar yayınlamak için her zaman gereken özeni ve duyarlılığı gösteriyoruz. Buna rağmen, uygulamalarımızda yer alan içeriklerin beklentilerinizi karşılayacağı, size yararlı olacağı veya kesin doğru bilgiler içereceğine dair hiçbir taahhütte bulunmamaktayız. Uygulamaları olduğu gibi sunmaktayız. Bu sebeple, uygulamalarımızdan kaynaklı yaşanacak herhangi bir olumsuz durum için Osman KOÇ'u sorumlu tutamayacağınızı kabul etmektesiniz.
            </p>
            <p>
                Bu uygulamaların güvenliği konusunda alınabilecek tüm önlemleri almak için gereken ölçüde çaba sarf etmekte ve Google Play Geliştirici Programı Politikaları sözleşmesi kapsamındaki yükümlülüklerini yerine getirmekteyiz. Bununla birlikte; internet ve dijital ortamlar yeterli düzeyde güvenli alanlar değildir. Bu yüzden size yüzde yüz güvenli bir hizmet sunacağımız konusunda herhangi bir garantide bulunmamaktayız.
            </p>
            <p>
                Bu uygulamalarda, üçüncü taraflara ait reklamlar ve linkler yer alabilir. Bu üçüncü taraflara ait reklamların ve linklerin niteliğinden, içeriğinden, güvenliğinden veya bunlardan kaynaklı oluşabilecek zararlardan Osman KOÇ sorumlu tutamayacağınızı kabul etmektesiniz. Google tarafından yayınlanan reklamlara ilişkin ayarlarınızı nasıl düzenleyeceğinizi, <a href="https://www.google.com/settings/ads">reklam ayarları</a> sayfasından öğrenebilirsiniz.
            </p>
            <p>
                Bu uygulamalarda yer alan sesli, yazılı ve görsel öğelerden ve yazılımlardan oluşan bütün içeriğe ilişkin her türlü telif hakkı Osman KOÇ’a aittir. Herhangi bir uygulamamızı veya bu uygulamaların telif haklarıyla korunan içeriğini; kopyalama, çoğaltma, yeniden yayımlama, parçalarına ayırma, tekrar kamuya sunma vb. eylemlerde bulunmayacağınızı kabul etmektesiniz.
            </p>
            <p>
                Burada belirtilen koşullarla ilgili görüş ve önerilerinizi, {sharedMetadata.email} mail adresinden iletebilirsiniz.
            </p>
            <p>
                Bu Gizlilik Politikası ve Kullanım Koşulları metninde değişiklik yapma hakkı Osman KOÇ'ta saklıdır. Yapılan değişiklikler anında yürürlüğe girecektir. Değişiklik yaptığımız tarihi, "son güncelleme tarihi" olarak en alt kısımda belirtiriz.
            </p>
            <hr />
            <div className='row md-12'>
                <div><b>Mağaza Linkleri: </b></div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <a href={sharedMetadata.urls.playStore} target='_blank'>
                        <PlayIcon size={16} /> Play Store
                    </a>
                    <b>&nbsp;&nbsp;</b>
                    <a href={sharedMetadata.urls.appStore} target='_blank'>
                        <AppleIcon size={16} /> AppStore
                    </a>
                </div>
            </div>
            <br />
            <div className='row md-12'>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <CalendarIcon size={16} />
                    <b>Son Güncelleme Tarihi:</b>
                    <span>07/12/2026</span>
                </div>
            </div>
        </div>
    );
}
