# QPay Demo QR

Пакет `@qpay/demo-qr` принимает 16 цифр и генерирует PNG с обычной ссылкой. В QR попадают только последние четыре цифры. **Код учебный, оплатить им нельзя.** Генерация локальная, без ключей и HTTP-запросов.

[![Сканируемый учебный QR для вымышленного счёта •••• 0042](demo-qr.png)](https://qpay.kg/demo/qr/#0042)

Наведите камеру или нажмите на QR, чтобы открыть учебную страницу «Счёт •••• 0042». Номер вымышленный. [Сгенерировать свой учебный QR →](https://qpay.kg/demo/generator/)

## Запуск за три шага

Для примера нужен Node.js 22. Пакет устанавливается из архива `npm pack`; в реестре npm его пока нет.

1. **Получите архив.** [Скачайте `qpay-demo-qr-0.1.0.tgz` из GitHub Releases](https://github.com/qpaykg/demo-qr/releases/download/v0.1.0/qpay-demo-qr-0.1.0.tgz) или соберите его в корне этого репозитория:

   ```sh
   npm pack
   ```

   Положите архив в текущий каталог перед следующим шагом.

2. **Установите пакет** в новый пример:

   ```sh
   mkdir qpay-example
   cd qpay-example
   npm init -y
   npm install ../qpay-demo-qr-0.1.0.tgz
   ```

3. **Сохраните PNG и получите ссылку:**

   ```sh
   node --input-type=module <<'JS'
   import { writeFile } from 'node:fs/promises';
   import { generateDemoQr } from '@qpay/demo-qr';

   const qr = await generateDemoQr('0000 0000 0000 0042');
   await writeFile('qpay-demo.png', Buffer.from(qr.pngDataUrl.split(',')[1], 'base64'));
   console.log(qr.url); // https://qpay.kg/demo/qr/#0042
   JS
   ```

### В браузере

Импортируйте пакет через сборщик, например Vite:

```js
import { generateDemoQr } from '@qpay/demo-qr';

const { pngDataUrl } = await generateDemoQr('0000 0000 0000 0042');
const image = new Image();
image.src = pngDataUrl;
image.alt = 'Учебный QR QPay';
document.body.append(image);
```

Если на сайте настроена CSP, разрешите `data:` в `img-src`.

## Контракт

`generateDemoQr(account, { origin }?)` возвращает `Promise<{ url, accountEnding, pngDataUrl }>`. Передайте строку из 16 цифр `0`–`9`. Пробелы игнорируются, начальные нули сохраняются. При неверном вводе Promise отклоняется с `InvalidAccountError`.

По умолчанию адрес страницы — `https://qpay.kg/demo/qr/`. Если вы разместили её на своём HTTP(S)-хосте, передайте его `origin`. При сканировании четыре цифры после `#` не входят в HTTP-запрос. Они не идентифицируют счёт.

## Статус

SDK не выпускает банковские ELQR, не выставляет счета и не подтверждает зачисления. На [главной qpay.kg](https://qpay.kg/) показан отдельный статический QR из тестового контура Дос-Кредобанка, выпущенный самим банком. Сквозную проверку зачисления не закончили, партнёрского SDK для реальных оплат пока нет.
