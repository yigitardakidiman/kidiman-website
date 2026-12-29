ESP32 ile ilk projem basitti: karttaki BOOT butonuna basınca kırmızı bir LED yanacak, bir daha basınca sönecek. Kod derlendi, karta yüklendi. Seri monitörde `Calling app_main()` satırı da göründü, yani program başlamıştı.

LED yanmadı.

Devrenin tamamı şu:

![ESP32'nin GPIO18 pini 220 ohm dirence, direnç LED'e, LED de GND'ye bağlı](/img/blog/led-devresi.webp "Bir pin, bir direnç, bir LED.")

Bu kadar küçük bir devrede bile şüphelenecek çok yer var. Pin numarası yanlış olabilir, kod pini hiç açmıyor olabilir, LED ters takılmış ya da bozuk olabilir. Hepsine tek tek bakmadan önce tek bir soruyu cevaplamak yetiyor: sorun kodda mı, devrede mi?

## Tek kabloyla ikiye bölmek

GPIO18'deki kabloyu çıkarıp kartın 3V3 pinine taktım. Direnç, LED ve GND bağlantısı yerinde kaldı.

ESP32'nin pini açıkken yaklaşık 3,3 volt veriyor. 3V3 pini aynı voltajı koddan bağımsız, sürekli verir. Yani bu hâliyle programın ne yaptığının önemi kalmıyor. Devre sağlamsa LED'in yanması lazım.

- **LED yanarsa** direnç, LED ve GND tarafı sağlamdır. Koda, pin numarasına ve kablonun GPIO18'deki ucuna bakarsın.
- **LED yanmazsa** devrede bir sorun vardır. Onu çözmeden koda dokunmanın anlamı yok.

Benimki yine yanmadı. Sorun devredeydi.

Sen de deneyeceksen iki şeye dikkat et: kabloyu değiştirirken USB'yi çek, direnci de devreden çıkarma. LED'i 3V3'e dirençsiz bağlarsan akımı sınırlayan bir şey kalmaz, LED bozulabilir.

## Bir satır yan

Sorun breadboard'daydı. LED'in bacağını dirençle aynı satıra değil, hemen yanındakine takmışım.

Breadboard'da bir satırdaki beş delik içeriden birbirine bağlı. Yan satırla ise hiçbir bağlantısı yok. İki parçanın birbirine değmesi için aynı satırda olmaları gerekiyor:

![Solda LED'in bacağı direncin bir alt satırında, LED sönük. Sağda ikisi aynı satırda, LED yanıyor](/img/blog/breadboard-satirlari.webp "Siyah nokta direncin, kırmızı nokta LED'in bacağı. Aynı renkteki delikler içeriden birbirine bağlı.")

Yukarıdan bakınca ikisi neredeyse yan yana duruyor. Ama arada bağlantı yok, akım geçmiyor.

Bacağı doğru satıra aldım, LED çalıştı.

## Derleyici uyarıyor, breadboard uyarmıyor

Aynı projede kodda da hata yapmıştım. LED'in durumunu tersine çevirmek için şunu yazmışım:

```c
led_durum != led_durum;
```

Bu satır hiçbir şeyi değiştirmiyor, sadece karşılaştırıyor. Doğrusu şu:

```c
led_durum = !led_durum;
```

Bunu derleyici yakaladı, satırı gösterip durdu: `self-comparison always evaluates to false`. Breadboard'da böyle bir mesaj yok. Yanlış satıra taktığında kod derlenir, yüklenir, çalışır ve hiçbir yerde hata görmezsin.

O yüzden LED yanmıyorsa koda dönmeden önce kabloyu 3V3'e al. Yine yanmıyorsa sırayla şunlara bak:

1. Birleşmesi gereken bacaklar gerçekten aynı satırda mı?
2. LED'in uzun bacağı direnç tarafında, kısa bacağı GND tarafında mı?
3. GND kablosu yerine tam oturmuş mu?
4. Başka bir LED takınca değişiyor mu?

LED yandığında kabloyu GPIO18'e geri takmayı unutma. Hâlâ sönükse artık koda bakabilirsin.

Projenin tamamı, bağlantılar ve karşılaştığım diğer hatalar GitHub'da: [01_gpio_blink_and_button](https://github.com/yigitardakidiman/embedded-systems-lab/tree/main/01_ESP_WROOM_32/01_beginner/01_gpio_blink_and_button)
