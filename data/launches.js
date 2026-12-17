// ТЕСТОВАЯ БАЗА ПРОШЛЫХ ЗАПУСКОВ — ВСЕ ДАННЫЕ ВЫДУМАНЫ.
// Замените этот файл выгрузкой реальных запусков в том же формате.
//
// Поля:
//  name     — название продукта
//  cat      — категория: pizza | snack | wrap | dessert | drink | breakfast | soup | salad
//  type     — new_category (новая категория/раздел) | extension (расширение категории) | lto (лимитированная)
//  mkt      — была ли рекламная поддержка запуска (true/false)
//  launch   — месяц запуска, ГГГГ-ММ
//  price    — цена для гостя на старте, ₽ с НДС
//  margin   — маржинальный доход на штуку, ₽ (цена без НДС − себестоимость − упаковка − труд − списания), до роялти
//  w2,w4    — рейтинг продукта (заказов с продуктом на 100 заказов) на 2-й и 4-й неделе
//  plat     — рейтинг на плато (среднее за недели 9–12 или позже)
//  neighbor — ближайшая позиция-«сосед», у которой новинка могла забирать продажи
//  dn       — сигнал каннибализации: изменение рейтинга соседа, п.п.
//             (8 недель после запуска минус 8 недель до, минус такая же разница год назад)
//  status   — что с продуктом сейчас
window.LAUNCHES = [
  {name:"Сырные палочки",cat:"snack",type:"extension",mkt:false,launch:"2023-04",price:229,margin:118,w2:3.1,w4:2.4,plat:1.8,neighbor:"Картофель",dn:-0.5,status:"в меню"},
  {name:"Куриные крылья барбекю",cat:"snack",type:"extension",mkt:true,launch:"2023-09",price:329,margin:150,w2:5.2,w4:4.0,plat:2.9,neighbor:"Наггетсы",dn:-1.1,status:"в меню"},
  {name:"Брауни",cat:"dessert",type:"extension",mkt:false,launch:"2023-07",price:159,margin:92,w2:2.1,w4:1.7,plat:1.5,neighbor:"Маффины",dn:-0.6,status:"в меню"},
  {name:"Сырники",cat:"breakfast",type:"new_category",mkt:true,launch:"2023-11",price:199,margin:105,w2:4.5,w4:3.2,plat:2.1,neighbor:"Десерты",dn:-0.2,status:"в меню"},
  {name:"Ролл с ветчиной",cat:"wrap",type:"extension",mkt:false,launch:"2024-02",price:239,margin:112,w2:2.6,w4:1.9,plat:1.2,neighbor:"Додстер",dn:-0.6,status:"снят"},
  {name:"Пицца с креветками",cat:"pizza",type:"extension",mkt:false,launch:"2024-04",price:999,margin:420,w2:3.5,w4:2.6,plat:2.1,neighbor:"Креветки с соусом",dn:-0.9,status:"в меню"},
  {name:"Милкшейк",cat:"drink",type:"new_category",mkt:true,launch:"2024-05",price:249,margin:140,w2:6.0,w4:4.3,plat:3.0,neighbor:"Напитки",dn:-0.9,status:"в меню"},
  {name:"Горячий сэндвич",cat:"wrap",type:"new_category",mkt:false,launch:"2024-06",price:259,margin:120,w2:2.2,w4:1.5,plat:0.9,neighbor:"Додстер",dn:-0.3,status:"снят"},
  {name:"Омлет с ветчиной",cat:"breakfast",type:"new_category",mkt:false,launch:"2024-09",price:219,margin:98,w2:1.8,w4:1.2,plat:0.7,neighbor:"Сырники",dn:-0.2,status:"снят"},
  {name:"Пицца «Барбекю-микс»",cat:"pizza",type:"lto",mkt:true,launch:"2024-10",price:849,margin:390,w2:9.5,w4:7.2,plat:5.1,neighbor:"Мясная",dn:-2.8,status:"снята по плану"},
  {name:"Суп в стакане",cat:"soup",type:"new_category",mkt:false,launch:"2025-01",price:249,margin:115,w2:2.4,w4:1.8,plat:1.4,neighbor:"Закуски",dn:-0.4,status:"в меню"},
  {name:"Чизкейк фисташковый",cat:"dessert",type:"extension",mkt:true,launch:"2025-02",price:229,margin:128,w2:4.0,w4:3.0,plat:2.2,neighbor:"Чизкейк",dn:-1.4,status:"в меню"},
  {name:"Пицца с грушей",cat:"pizza",type:"lto",mkt:false,launch:"2025-03",price:799,margin:380,w2:4.2,w4:2.9,plat:1.9,neighbor:"Сырная",dn:-0.5,status:"снята по плану"},
  {name:"Салат с курицей",cat:"salad",type:"new_category",mkt:false,launch:"2025-04",price:289,margin:120,w2:2.0,w4:1.6,plat:1.3,neighbor:"Закуски",dn:-0.2,status:"в меню"},
  {name:"Холодный чай",cat:"drink",type:"extension",mkt:false,launch:"2025-06",price:159,margin:95,w2:3.4,w4:2.9,plat:2.5,neighbor:"Лимонады",dn:-1.2,status:"в меню"},
  {name:"Пицца «Четыре мяса»",cat:"pizza",type:"extension",mkt:false,launch:"2025-08",price:899,margin:405,w2:6.5,w4:5.4,plat:4.6,neighbor:"Пепперони",dn:-2.1,status:"в меню"},
  {name:"Острая чоризо",cat:"pizza",type:"extension",mkt:true,launch:"2026-03",price:879,margin:400,w2:8.0,w4:6.1,plat:4.9,neighbor:"Пепперони",dn:-3.0,status:"в меню"}
];
