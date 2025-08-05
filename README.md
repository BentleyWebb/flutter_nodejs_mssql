# Flutter Node.js MSSQL Projesi

Bu proje, Flutter mobil uygulaması ve Node.js backend API'sini içeren tam yığın bir uygulamadır. MSSQL veritabanı ile çalışır.

## Özellikler

- Modern Flutter UI tasarımı
- Node.js Express.js backend API
- MSSQL veritabanı entegrasyonu
- CORS desteği
- Error handling
- Null safety desteği
- Modern JavaScript/Dart syntax

## Proje Yapısı

```
flutter_nodejs_mssql-master/
├── lib/                          # Flutter kaynak kodları
│   ├── main.dart                 # Ana Flutter dosyası
│   ├── login_page.dart           # Giriş sayfası
│   ├── models/                   # Veri modelleri
│   │   ├── customer.dart
│   │   ├── department.dart
│   │   ├── employee.dart
│   │   └── project.dart
│   └── ui/                       # UI bileşenleri
│       ├── bubble_indication_painter.dart
│       └── theme.dart
├── app.js                        # Node.js Express server
├── DBConnection.js               # Veritabanı bağlantı modülü
├── package.json                  # Node.js bağımlılıkları
└── pubspec.yaml                  # Flutter bağımlılıkları
```

## Kurulum

### Flutter Uygulaması

1. Flutter SDK'nın yüklü olduğundan emin olun
2. Proje dizininde şu komutu çalıştırın:
   ```bash
   flutter pub get
   ```
3. Uygulamayı çalıştırmak için:
   ```bash
   flutter run
   ```

### Node.js Backend

1. Node.js'in yüklü olduğundan emin olun
2. Proje dizininde şu komutu çalıştırın:
   ```bash
   npm install
   ```
3. Sunucuyu başlatmak için:
   ```bash
   npm start
   ```
   veya geliştirme modu için:
   ```bash
   npm run dev
   ```

## Veritabanı Yapılandırması

`DBConnection.js` dosyasında veritabanı bağlantı ayarlarını güncelleyin:

```javascript
const dbConfig = {
    server: 'YOUR_SERVER_NAME',
    database: 'YOUR_DATABASE_NAME',
    user: 'YOUR_USERNAME',
    password: 'YOUR_PASSWORD',
    // ... diğer ayarlar
};
```

## API Endpoints

- `GET /employee/get_all` - Tüm çalışanları getir
- `POST /employee/get_by_companyid` - Şirket ID'sine göre çalışanları getir
- `GET /company/get_all` - Tüm şirketleri getir
- `POST /individual/sign_up` - Bireysel kullanıcı kaydı
- `POST /company/sign_up` - Şirket kaydı
- `POST /post_test` - Test endpoint'i

## Güncellemeler

Bu versiyon aşağıdaki iyileştirmeleri içerir:

### Flutter Tarafı:
- Null safety desteği eklendi
- Modern Flutter syntax'ına güncellendi
- Deprecated widget'lar (FlatButton) güncellendi
- Model sınıfları iyileştirildi
- Error handling eklendi

### Backend Tarafı:
- CORS desteği eklendi
- Modern JavaScript syntax'ına güncellendi
- Error handling eklendi
- Input validation eklendi
- Connection pooling iyileştirildi
- Graceful shutdown eklendi

## Geliştirme Notları

- Flutter uygulaması null safety kullanır
- Backend 0.0.0.0:3000 adresinde çalışır
- CORS tüm origin'ler için etkindir
- Veritabanı bağlantısı connection pooling kullanır

## Lisans

MIT License

