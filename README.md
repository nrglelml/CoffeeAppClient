# CoffeeApp Client

Koppee temalı kahve dükkânı sitesi ve admin paneli. Angular 22 ile yazılmıştır, bütün içeriği API'den alır.

API projesi: [CoffeeAppServer](https://github.com/nrglelml/CoffeeAppServer)

## Ekran görüntüleri

### Site

![Ana sayfa](<img width="%100" src="https://github.com/user-attachments/assets/c8bfc076-bce6-4a7b-90d8-3c0c19a905b7" />
)

| Menü | Rezervasyon |
|---|---|
| ![Menü](<img width="%100" src="https://github.com/user-attachments/assets/2df802f4-f587-48d1-b656-519c5b5ead10" />
) | ![Rezervasyon](<img width="%100" src="https://github.com/user-attachments/assets/7ba7dc08-ba75-4137-93d2-ffa4ba339563" />
) |

### Admin paneli

| Giriş | Ürünler |
|---|---|
| ![Giriş](<img width="%100" src="https://github.com/user-attachments/assets/b617a287-fcdf-41d8-a736-c0b8bb2545bd" />
) | ![Ürünler](<img width="%100" src="https://github.com/user-attachments/assets/8986a5c6-c7cb-446a-bb81-c016a80b73bd" />

) |

| Ürün ekleme | Rezervasyonlar |
|---|---|
| ![Ürün ekleme](<img width="%100" src="https://github.com/user-attachments/assets/13b7ec05-2a3f-45ab-ac43-d605cdfbd950" />
) | ![Rezervasyonlar](<img width="%100" src="https://github.com/user-attachments/assets/8ebfc778-344a-4e62-9b92-f9e77d309f4d" />
) |

## Özellikler

**Site**

- Banner, hakkımızda, hizmetler, menü, kampanya, yorumlar ve iletişim bölümleri
- Kategorilere göre gruplanmış menü
- Masa rezervasyonu, iletişim mesajı ve bülten kaydı
- Admin panelinden yönetilen footer: adres, çalışma saatleri, sosyal medya

**Admin paneli**

- JWT ile giriş, şifre değiştirme ve çıkış
- Site içeriklerini listeleme, ekleme, güncelleme ve silme
- Görsel yükleme
- Rezervasyonları onaylama veya reddetme
- Gelen mesajları okuma, aboneleri görüntüleme

## Kullanılan teknolojiler

- Angular 22 (standalone component, signal, reactive forms)
- Bootstrap 4 ve jQuery (tema için)
- jwt-decode

## Kurulum

Önce [CoffeeAppServer](https://github.com/nrglelml/CoffeeAppServer) projesini kurup çalıştırın. Client, API'yi `https://localhost:7000` adresinde arar.

Gerekenler: Node.js 22 (22.22.3 ve üzeri), 24 (24.15 ve üzeri) veya 26.

```bash
git clone https://github.com/nrglelml/CoffeeAppClient.git
cd CoffeeAppClient
npm install
npm start
```

Site `http://localhost:4200`, admin paneli `http://localhost:4200/admin` adresinde açılır. Giriş bilgileri, server projesinde `appsettings.json` içindeki `AdminUser` bölümünde yazdığınız kullanıcı adı ve şifredir.

Veritabanı ilk kurulumda boştur. Sitenin dolu görünmesi için önce admin panelinden içerik ekleyin.

Veriler gelmiyorsa `https://localhost:7000/swagger` adresinin tarayıcıda sertifika uyarısı vermeden açıldığını kontrol edin.

## Sayfalar

| Adres | Sayfa |
|---|---|
| `/` | Ana sayfa |
| `/about` | Hakkımızda |
| `/services` | Hizmetler |
| `/menu` | Menü |
| `/reservation` | Rezervasyon |
| `/testimonials` | Yorumlar |
| `/contact` | İletişim |
| `/login` | Admin girişi |
| `/admin` | Admin paneli (yalnızca Admin) |

## Mimari

- **Servisler:** Her entity için `@Injectable({ providedIn: 'root' })` ile tanımlanmış ayrı bir servis vardır. Component'lar servisleri `inject()` ile alır.
- **Listeleme:** Veriler `signal` içinde tutulur. Silinen kayıt, sayfa yenilenmeden listeden çıkar.
- **Güncelleme:** Seçilen satır, güncelleme sayfasına Router state ile taşınır. State boşsa kullanıcı listeye döner.
- **Guard:** `authGuard`, `/admin` ve altındaki bütün sayfaları korur. Token'ın süresini ve Admin rolünü kontrol eder.
- **Interceptor:** `authInterceptor`, isteklere token ekler. API 401 dönerse oturumu kapatıp giriş sayfasına yönlendirir.

## Klasör yapısı

```
src
├── admin-components   Admin paneli sayfaları
├── ui-components      Site sayfaları ve bölümleri
├── layouts            Site ve admin düzenleri
├── services           API servisleri
├── models             TypeScript modelleri
├── guards             Route koruması
├── interceptors       Token ekleme ve 401 yönetimi
├── utils              Yardımcı fonksiyonlar
└── templates          Koppee temasının stil ve script dosyaları
```

## Tema

Arayüzde [HTML Codex](https://htmlcodex.com) tarafından tasarlanan ve [ThemeWagon](https://themewagon.com) tarafından dağıtılan Koppee teması kullanılmıştır.
