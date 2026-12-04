# Демонстрационные почерки

Локальные шрифты для интерактивного предпросмотра `#handwriting`. Браузер получает их с сайта; обращений к Google Fonts при просмотре нет.

| Название в интерфейсе | Шрифт | Источник |
| --- | --- | --- |
| Аккуратный | Bad Script | [google/fonts](https://github.com/google/fonts/tree/main/ofl/badscript) |
| Размашистый | Caveat | [google/fonts](https://github.com/google/fonts/tree/main/ofl/caveat) |
| Компактный | Neucha | [google/fonts](https://github.com/google/fonts/tree/main/ofl/neucha) |
| С наклоном | Marck Script | [google/fonts](https://github.com/google/fonts/tree/main/ofl/marckscript) |

Лицензии SIL Open Font License лежат рядом с каждым шрифтом в `OFL-*.txt`. Файлы шрифтов не изменены.

Это образцы для согласования интерфейса. Чтобы предпросмотр соответствовал готовым работам, замените их шрифтами, используемыми при выполнении заказов, и уточните названия в `src/lib/handwriting.ts`. Подключение шрифтов находится в `src/components/HandwritingPreview.tsx`.

Кнопка расчёта передаёт тему и идентификатор почерка в `/order`. Форма принимает только известные идентификаторы и добавляет выбранный почерк в редактируемый комментарий заявки. Комментарий передаётся исполнителю через существующий обработчик заказов.
