// Datos del viaje. Edita este archivo para cambiar el plan.
// Precios, horarios y hoteles son aproximados o por definir: verifícalos antes de reservar.
window.TRIP = {
  title: 'Japón 2027',
  subtitle: 'Setouchi · Fukuoka · Nagasaki · Okinawa',
  departure: '2027-05-16T18:00:00+02:00', // salida desde Hamburgo (hora aprox.)
  start: '2027-05-16',
  end: '2027-05-31',

  // Zonas: color e info general
  areas: {
    travel:   { name: 'Viaje',        color: '#6B675E', tint: '#ECE9E2' },
    nagoya:   { name: 'Nagoya',       color: '#5B4B8A', tint: '#E6E1F2' },
    setouchi: { name: 'Setouchi',     color: '#2E7D74', tint: '#D5EBE7' },
    fukuoka:  { name: 'Fukuoka',      color: '#2F4B7C', tint: '#DCE4F2' },
    nagasaki: { name: 'Nagasaki',     color: '#B5432F', tint: '#F5DDD6' },
    okinawa:  { name: 'Okinawa',      color: '#B7791F', tint: '#F6E7C8' }
  },

  // Bases (para la barra de ruta)
  bases: [
    { area: 'nagoya',   label: 'Nagoya 名古屋',      dates: '17 may', nights: 1 },
    { area: 'setouchi', label: 'Okayama · Kurashiki · Naoshima', dates: '18–20 may', nights: 2 },
    { area: 'fukuoka',  label: 'Fukuoka 福岡',       dates: '20–23 may', nights: 3 },
    { area: 'nagasaki', label: 'Nagasaki 長崎',      dates: '23–25 may', nights: 2 },
    { area: 'okinawa',  label: 'Naha 那覇',          dates: '25–28 may', nights: 3 },
    { area: 'okinawa',  label: 'Onna 恩納 (Okinawa)', dates: '28–30 may', nights: 2 },
    { area: 'nagoya',   label: 'Nagoya 名古屋',      dates: '30 may', nights: 1 }
  ],

  // Días. type: 'stop' (lugar) o 'leg' (trayecto). wiki: título en Wikipedia en inglés para la foto; wikiJa: título en Wikipedia en japonés si no hay en inglés.
  days: [
    { date: '2027-05-16', area: 'travel', title: 'Salida desde Hamburgo', hotel: 'Avión',
      weather: null, rain: null,
      items: [
        { type: 'leg', time: 'tarde', text: 'Finnair Hamburgo → Helsinki' },
        { type: 'leg', time: '00:45', text: 'Finnair Helsinki → Nagoya (Centrair), vuelo nocturno ~12 h 50 min' }
      ] },
    { date: '2027-05-17', area: 'nagoya', title: 'Llegada a Japón', hotel: '[Hotel cerca de Nagoya Station] (estación central de Nagoya)',
      weather: [26, 16], rain: 'Día de llegada, sin planes.',
      items: [
        { type: 'stop', time: '19:35', name: 'Llegada a Centrair', jp: '中部国際空港', note: 'Inmigración y aduana con los QR de Visit Japan Web. Comprar/recargar Suica.', wiki: 'Chūbu Centrair International Airport', lat: 34.8584, lng: 136.8054, cat: 'transporte' },
        { type: 'leg', time: '21:00', text: 'Meitetsu μSKY a Nagoya Station · 28 min · ~¥1,250' },
        { type: 'stop', time: '21:30', name: 'Hotel en Nagoya', jp: '名古屋駅', note: 'Cena rápida: miso-katsu o tebasaki en la estación.', wiki: 'Nagoya Station', lat: 35.1709, lng: 136.8815, cat: 'hotel' }
      ] },
    { date: '2027-05-18', area: 'setouchi', title: 'Okayama y Kurashiki', hotel: '[Ryokan u hotel en Bikan] (barrio histórico de Kurashiki)',
      weather: [25, 15], rain: 'Museo del castillo de Okayama y Ohara Museum of Art: los dos son interiores.',
      items: [
        { type: 'leg', time: '08:30', text: 'Shinkansen Nozomi Nagoya → Okayama · 1 h 40 · dejar maletas en las taquillas (coin lockers) de la estación' },
        { type: 'leg', time: '10:15', text: 'Tranvía de Okayama a Shiroshita (~5 min, acepta Suica) y paseo de 10 min' },
        { type: 'stop', time: '10:30', name: 'Jardín Kōraku-en', jp: '後楽園', note: 'Uno de los tres jardines más famosos de Japón. Caminos llanos, ~1 h 15.', wiki: 'Kōraku-en', lat: 34.6672, lng: 133.9354, cat: 'visitas' },
        { type: 'stop', time: '12:00', name: 'Castillo de Okayama', jp: '岡山城', note: 'El "castillo del cuervo", negro. Se cruza un puente desde el jardín.', wiki: 'Okayama Castle', lat: 34.6652, lng: 133.9360, cat: 'visitas' },
        { type: 'stop', time: '13:00', name: 'Almuerzo: bara-zushi', jp: 'ばら寿司', note: 'El sushi típico de Okayama, cerca de la estación. [Restaurante por elegir]', wiki: 'Chirashizushi', lat: 34.6655, lng: 133.9185, cat: 'comida' },
        { type: 'leg', time: '14:15', text: 'Recoger maletas · JR Sanyo Line Okayama → Kurashiki · 17 min · ~¥330' },
        { type: 'stop', time: '15:00', name: 'Barrio histórico Bikan', jp: '倉敷美観地区', note: 'Canales con sauces, almacenes blancos, paseo en barca.', wiki: 'Kurashiki', lat: 34.5955, lng: 133.7718, cat: 'visitas' },
        { type: 'stop', time: '15:45', name: 'Ohara Museum of Art', jp: '大原美術館', note: 'Primer museo de arte occidental de Japón. Cierra a las 17:00 y los lunes.', wiki: 'Ōhara Museum of Art', lat: 34.5961, lng: 133.7708, cat: 'visitas' },
        { type: 'stop', time: '17:00', name: 'Kurashiki Denim Street', jp: '倉敷デニムストリート', note: 'Denim japonés. Mandar desde el hotel las maletas grandes a Fukuoka.', wiki: 'Japanese denim', lat: 34.5958, lng: 133.7724, cat: 'compras' },
        { type: 'stop', time: '19:00', name: 'Cena: mariscos del mar interior', jp: '瀬戸内', note: '[Restaurante por elegir]', wiki: 'Seto Inland Sea', lat: 34.5966, lng: 133.7715, cat: 'comida', status: 'reservar' }
      ] },
    { date: '2027-05-19', area: 'setouchi', title: 'Naoshima, la isla del arte', hotel: 'Hotel Wright Style (isla de Naoshima) · reservado',
      weather: [25, 16], rain: 'Casi todo es interior (museos): la lluvia molesta poco.',
      items: [
        { type: 'leg', time: '08:00', text: 'JR Kurashiki → Okayama → Uno · ~1 h · ferry a Miyanoura 20 min · ¥300' },
        { type: 'stop', time: '09:45', name: 'Bici eléctrica en Miyanoura', jp: '宮浦港', note: 'Alquilar bicis eléctricas en el puerto para no depender del bus, que se llena. Dejar la mochila en el hotel.', wiki: 'Naoshima', lat: 34.4628, lng: 133.9956, cat: 'transporte' },
        { type: 'stop', time: '10:15', name: 'Art House Project, Honmura', jp: '家プロジェクト', note: 'Casas antiguas convertidas en obras de arte. Entrada combinada.', wiki: 'Art House Project', lat: 34.4589, lng: 134.0053, cat: 'visitas' },
        { type: 'stop', time: '13:00', name: 'Chichu Art Museum', jp: '地中美術館', note: 'Monet, Turrell y De Maria bajo tierra. Entrada con hora: reservar online. Cierra lunes.', wiki: 'Chichu Art Museum', lat: 34.4497, lng: 133.9875, cat: 'visitas', status: 'reservar' },
        { type: 'stop', time: '15:00', name: 'Museo Lee Ufan', jp: '李禹煥美術館', note: 'Edificio de Tadao Ando, muy tranquilo. ~45 min.', wiki: 'Lee Ufan Museum', wikiJa: '李禹煥美術館', lat: 34.4479, lng: 133.9866, cat: 'visitas' },
        { type: 'stop', time: '16:00', name: 'Valley Gallery', jp: 'ヴァレーギャラリー', note: 'Las bolas de acero de Kusama ("Narcissus Garden") en un pequeño valle.', wiki: 'Yayoi Kusama', lat: 34.4465, lng: 133.9900, cat: 'visitas' },
        { type: 'stop', time: '16:45', name: 'Benesse House Museum', jp: 'ベネッセハウス', note: 'Museo de Tadao Ando junto al mar. Abre hasta las 21:00, así que no hay prisa.', wiki: 'Benesse House', lat: 34.4457, lng: 133.9938, cat: 'visitas' },
        { type: 'stop', time: '18:30', name: 'Calabaza amarilla al atardecer', jp: '南瓜', note: 'La calabaza de Yayoi Kusama en el muelle, con menos gente al final del día.', wiki: 'Naoshima', lat: 34.4467, lng: 133.9917, cat: 'visitas' },
        { type: 'stop', time: '20:00', name: 'Calabaza roja y baño I♥湯', jp: '直島銭湯 I♥湯', note: 'De vuelta en Miyanoura: la calabaza roja y el baño público decorado por Shinro Ohtake.', wikiJa: '直島銭湯', wiki: 'Naoshima', lat: 34.4617, lng: 133.9970, cat: 'visitas' }
      ] },
    { date: '2027-05-20', area: 'setouchi', title: 'Teshima y tren a Fukuoka', hotel: '[Hotel en Tenjin o Hakata] (barrios céntricos de Fukuoka)',
      weather: [25, 16], rain: 'El museo es interior; el resto es transporte.',
      items: [
        { type: 'leg', time: '09:00', text: 'Devolver bicis · ferry Miyanoura → Teshima (Ieura) · ~20 min · bus o bici en Teshima' },
        { type: 'stop', time: '10:00', name: 'Teshima Art Museum', jp: '豊島美術館', note: 'Una gota de agua dentro de una concha de hormigón. Entrada con hora. Cierra martes.', wiki: 'Teshima Art Museum', lat: 34.4908, lng: 134.0845, cat: 'visitas', status: 'reservar' },
        { type: 'leg', time: '13:00', text: 'Ferry Teshima → Uno · JR a Okayama · Shinkansen a Hakata ~1 h 45' },
        { type: 'stop', time: '18:30', name: 'Llegada a Fukuoka', jp: '博多駅', note: 'Recoger las maletas enviadas desde Kurashiki.', wiki: 'Hakata Station', lat: 33.5902, lng: 130.4207, cat: 'hotel' }
      ] },
    { date: '2027-05-21', area: 'fukuoka', title: 'Fukuoka: día de shopping', hotel: '[Hotel en Tenjin o Hakata] (barrios céntricos de Fukuoka)',
      weather: [25, 17], rain: 'Tenjin Chikagai es un centro comercial subterráneo: perfecto si llueve.',
      items: [
        { type: 'stop', time: '10:30', name: 'Tenjin y Tenjin Chikagai', jp: '天神地下街', note: 'Grandes almacenes (Iwataya, Daimaru, Parco) y la calle subterránea.', wiki: 'Tenjin, Fukuoka', lat: 33.5913, lng: 130.3989, cat: 'compras' },
        { type: 'stop', time: '14:00', name: 'Daimyo', jp: '大名', note: 'Tiendas pequeñas, ropa vintage y cafés.', wiki: 'Chūō-ku, Fukuoka', lat: 33.5880, lng: 130.3940, cat: 'compras' },
        { type: 'stop', time: '17:00', name: 'Ohori Park', jp: '大濠公園', note: 'Paseo junto al lago para descansar.', wiki: 'Ōhori Park', lat: 33.5862, lng: 130.3765, cat: 'visitas' },
        { type: 'stop', time: '19:30', name: 'Yatai de Nakasu', jp: '中洲屋台', note: 'Puestos callejeros junto al río: ramen tonkotsu, yakitori, oden.', wiki: 'Yatai (food cart)', lat: 33.5930, lng: 130.4058, cat: 'comida' }
      ] },
    { date: '2027-05-22', area: 'fukuoka', title: 'Hakata y Dazaifu', hotel: '[Hotel en Tenjin o Hakata] (barrios céntricos de Fukuoka)',
      weather: [25, 17], rain: 'Canal City y JR Hakata City (todo cubierto).',
      items: [
        { type: 'leg', time: '09:30', text: 'Nishitetsu Tenjin → Dazaifu · ~35 min · ~¥420' },
        { type: 'stop', time: '10:15', name: 'Dazaifu Tenmangu', jp: '太宰府天満宮', note: 'Santuario con un pabellón temporal muy fotogénico; probar umegae-mochi. Starbucks de Kengo Kuma en la calle principal.', wiki: 'Dazaifu Tenman-gū', lat: 33.5215, lng: 130.5349, cat: 'visitas' },
        { type: 'stop', time: '14:30', name: 'Canal City Hakata', jp: 'キャナルシティ博多', note: 'Centro comercial con espectáculo de agua y Ramen Stadium.', wiki: 'Canal City Hakata', lat: 33.5896, lng: 130.4110, cat: 'compras' },
        { type: 'stop', time: '17:00', name: 'JR Hakata City + Amu Plaza', jp: 'JR博多シティ', note: 'Tiendas en la estación y terraza en la azotea.', wiki: 'Hakata Station', lat: 33.5902, lng: 130.4207, cat: 'compras' },
        { type: 'stop', time: '19:30', name: 'Cena: motsunabe', jp: 'もつ鍋', note: 'El plato típico de Fukuoka. [Restaurante por elegir]', wiki: 'Motsunabe', lat: 33.5905, lng: 130.4150, cat: 'comida', status: 'reservar' }
      ] },
    { date: '2027-05-23', area: 'nagasaki', title: 'Nagasaki histórico', hotel: '[Hotel cerca de Nagasaki Station] (estación central de Nagasaki)',
      weather: [24, 17], rain: 'Museo de Dejima y Museo de Historia y Cultura de Nagasaki.',
      items: [
        { type: 'leg', time: '09:00', text: 'Relay Kamome + Shinkansen Kamome Hakata → Nagasaki · ~1 h 20' },
        { type: 'stop', time: '11:00', name: 'Dejima', jp: '出島', note: 'La isla-puesto comercial holandés reconstruida.', wiki: 'Dejima', lat: 32.7437, lng: 129.8730, cat: 'visitas' },
        { type: 'stop', time: '13:00', name: 'Barrio chino Shinchi', jp: '長崎新地中華街', note: 'Almuerzo: champon y sara-udon.', wiki: 'Nagasaki Chinatown', lat: 32.7417, lng: 129.8770, cat: 'comida' },
        { type: 'stop', time: '14:30', name: 'Oura Church + Glover Garden', jp: 'グラバー園', note: 'Iglesia patrimonio UNESCO y casas occidentales con vistas al puerto (con escaleras mecánicas).', wiki: 'Glover Garden', lat: 32.7339, lng: 129.8691, cat: 'visitas' },
        { type: 'stop', time: '19:00', name: 'Vista nocturna Mt Inasa', jp: '稲佐山', note: 'Subida en teleférico, sin caminar. Una de las vistas nocturnas más famosas de Japón.', wiki: 'Mount Inasa', lat: 32.7517, lng: 129.8536, cat: 'visitas' }
      ] },
    { date: '2027-05-24', area: 'nagasaki', title: 'Gunkanjima y Parque de la Paz', hotel: '[Hotel cerca de Nagasaki Station] (estación central de Nagasaki)',
      weather: [24, 17], rain: 'Si cancelan el barco: Museo de la Bomba Atómica y Museo de Dejima.',
      items: [
        { type: 'stop', time: '09:00', name: 'Gunkanjima (Isla Acorazado)', jp: '軍艦島', note: 'Tour en barco ~3 h a la isla minera abandonada. Depende del mar: reservar y tener plan B.', wiki: 'Hashima Island', lat: 32.6277, lng: 129.7386, cat: 'visitas', status: 'reservar' },
        { type: 'stop', time: '14:00', name: 'Parque de la Paz y Museo de la Bomba Atómica', jp: '平和公園', note: 'Visita serena, ~2 h.', wiki: 'Nagasaki Peace Park', lat: 32.7765, lng: 129.8634, cat: 'visitas' },
        { type: 'stop', time: '18:00', name: 'Cena en Shianbashi', jp: '思案橋', note: 'Zona de bares e izakayas.', wikiJa: '思案橋', lat: 32.7419, lng: 129.8812, cat: 'comida' }
      ] },
    { date: '2027-05-25', area: 'okinawa', title: 'Vuelo a Okinawa y tarde en Naha', hotel: '[Hotel en Naha] (capital de Okinawa, junto al aeropuerto)',
      weather: [28, 23], rain: 'Mercado Makishi y tiendas cubiertas de Heiwa-dori.',
      items: [
        { type: 'leg', time: '10:00', text: 'Vuelo Nagasaki → Naha (directo si hay; si no, vía Fukuoka) · [por reservar]' },
        { type: 'leg', time: '13:00', text: 'Yui Rail (monorraíl, acepta Suica) del aeropuerto al hotel · ~15 min' },
        { type: 'stop', time: '15:00', name: 'Kokusai-dori', jp: '国際通り', note: 'La calle principal de Naha: tiendas, awamori, comida local.', wiki: 'Kokusai-dōri', lat: 26.2150, lng: 127.6870, cat: 'compras' },
        { type: 'stop', time: '18:00', name: 'Mercado Makishi', jp: '第一牧志公設市場', note: 'Compras el pescado abajo y te lo cocinan arriba. Buena cena el primer día.', wiki: 'Makishi Public Market', lat: 26.2147, lng: 127.6893, cat: 'comida' }
      ] },
    { date: '2027-05-26', area: 'okinawa', title: 'Islas Kerama (excursión en barco)', hotel: '[Hotel en Naha] (capital de Okinawa, junto al aeropuerto)',
      weather: [28, 23], rain: 'Si el mar está malo, cambiar con el día 27 o ir a Okinawa World (cueva, interior).',
      items: [
        { type: 'leg', time: '09:00', text: 'Ferry rápido Tomari → Zamami · ~50 min · reservar' },
        { type: 'stop', time: '10:30', name: 'Isla Zamami y playa Furuzamami', jp: '座間味島', note: 'Agua turquesa, snorkel desde la playa, sin caminatas.', wiki: 'Zamami, Okinawa', lat: 26.2285, lng: 127.3035, cat: 'naturaleza', status: 'reservar' },
        { type: 'leg', time: '16:00', text: 'Ferry de vuelta a Naha' },
        { type: 'stop', time: '19:00', name: 'Cena: comida de Okinawa', jp: '沖縄料理', note: 'Goya champuru, Okinawa soba, rafute.', wiki: 'Okinawan cuisine', lat: 26.2140, lng: 127.6880, cat: 'comida' }
      ] },
    { date: '2027-05-27', area: 'okinawa', title: 'Norte de Okinawa en tour en bus', hotel: '[Hotel en Naha] (capital de Okinawa, junto al aeropuerto)',
      weather: [28, 23], rain: 'El acuario ocupa medio día y es interior; el tour sale igual.',
      items: [
        { type: 'leg', time: '08:00', text: 'Tour de un día en bus desde Naha (recogida en el centro, guía) · ~¥7.000 por persona · reservar' },
        { type: 'stop', time: '09:30', name: 'Cabo Manzamo', jp: '万座毛', note: 'Acantilado sobre el mar, paseo corto y llano.', wiki: 'Cape Manzamo', lat: 26.5045, lng: 127.8505, cat: 'naturaleza' },
        { type: 'stop', time: '11:30', name: 'Okinawa Churaumi Aquarium', jp: '沖縄美ら海水族館', note: 'Tiburones ballena en uno de los tanques más grandes del mundo.', wiki: 'Okinawa Churaumi Aquarium', lat: 26.6944, lng: 127.8779, cat: 'visitas', status: 'reservar' },
        { type: 'stop', time: '15:00', name: 'Isla Kouri', jp: '古宇利島', note: 'Puente sobre el mar y playa Tinu (la de los corazones).', wiki: 'Kōri Island', lat: 26.7016, lng: 128.0240, cat: 'naturaleza' },
        { type: 'leg', time: '18:30', text: 'Vuelta a Naha con el tour' }
      ] },
    { date: '2027-05-28', area: 'okinawa', title: 'Castillo de Shuri y bus al resort', hotel: '[Resort en Onna] (costa de playas de Okinawa, 1 h al norte de Naha)',
      weather: [28, 23], rain: 'Shuri es en parte cubierto; la tarde es de resort.',
      items: [
        { type: 'stop', time: '09:00', name: 'Castillo de Shuri', jp: '首里城', note: 'En reconstrucción tras el incendio de 2019. Yui Rail hasta Shuri. Dejar maletas en el hotel de Naha.', wiki: 'Shuri Castle', lat: 26.2170, lng: 127.7195, cat: 'visitas' },
        { type: 'leg', time: '12:30', text: 'Airport Limousine Bus Naha → resort en Onna (para en la puerta) · ~1 h 15 · ~¥1.700 (o taxi ~¥8.000)' },
        { type: 'stop', time: '15:00', name: 'Playa del resort', jp: 'ビーチ', note: 'Check-in, playa y atardecer.', wiki: 'Onna, Okinawa', lat: 26.4700, lng: 127.8300, cat: 'naturaleza' }
      ] },
    { date: '2027-05-29', area: 'okinawa', title: 'Día libre de resort', hotel: '[Resort en Onna] (costa de playas de Okinawa, 1 h al norte de Naha)',
      weather: [28, 23], rain: 'Mihama American Village en Chatan (taxi ~30 min): tiendas y cafés.',
      items: [
        { type: 'stop', time: '10:00', name: 'Playa y piscina del resort', jp: 'リゾート', note: 'Día sin horarios. Snorkel o kayak desde la playa del hotel.', wiki: 'Onna, Okinawa', lat: 26.4700, lng: 127.8300, cat: 'naturaleza' },
        { type: 'stop', time: '16:00', name: 'Mihama American Village', jp: '美浜アメリカンビレッジ', note: 'Opcional, en taxi desde el resort. Tiendas, cafés y atardecer.', wiki: 'Mihama American Village', lat: 26.3165, lng: 127.7570, cat: 'compras' }
      ] },
    { date: '2027-05-30', area: 'nagoya', title: 'Bus al aeropuerto y vuelo a Nagoya', hotel: '[Hotel en Nagoya] (cerca de la estación o de Sakae, el centro)',
      weather: [26, 16], rain: 'Sakae tiene centros comerciales subterráneos.',
      items: [
        { type: 'leg', time: '08:30', text: 'Airport Limousine Bus resort en Onna → aeropuerto de Naha · ~1 h 30 · ~¥1.700 · maletas en el bus' },
        { type: 'stop', time: '10:30', name: 'Ashibinaa Outlet', jp: 'あしびなー', note: 'Opcional si el vuelo es por la tarde: maletas en consigna del aeropuerto, taxi ~15 min.', wikiJa: '沖縄アウトレットモールあしびなー', lat: 26.1592, lng: 127.6550, cat: 'compras' },
        { type: 'leg', time: '14:00', text: 'Vuelo Naha → Nagoya (Centrair) · ~2 h 15 · facturar las maletas · [por reservar, mejor por la tarde]' },
        { type: 'stop', time: '18:30', name: 'Sakae', jp: '栄', note: 'Cena de despedida.', wiki: 'Sakae, Nagoya', lat: 35.1700, lng: 136.9085, cat: 'compras' }
      ] },
    { date: '2027-05-31', area: 'travel', title: 'Vuelta a casa', hotel: '—',
      weather: null, rain: null,
      items: [
        { type: 'leg', time: 'mañana', text: 'Meitetsu μSKY a Centrair · 28 min' },
        { type: 'leg', time: '[hora]', text: 'Finnair Nagoya → Helsinki → Hamburgo' }
      ] }
  ],

  // Trayectos (para la tabla y la calculadora). fare en yenes, aproximado. jr: cubierto por el JR Pass nacional.
  legs: [
    { date: '16 may', from: 'Hamburgo', to: 'Nagoya (vía Helsinki)', how: 'Finnair', fare: null, jr: false, status: 'reservar' },
    { date: '17 may', from: 'Centrair', to: 'Nagoya Station', how: 'Meitetsu μSKY', fare: 1250, jr: false },
    { date: '18 may', from: 'Nagoya', to: 'Okayama', how: 'Shinkansen Nozomi', fare: 11600, jr: true },
    { date: '18 may', from: 'Okayama', to: 'Kurashiki', how: 'JR Sanyo Line', fare: 330, jr: true },
    { date: '19 may', from: 'Kurashiki', to: 'Uno', how: 'JR local', fare: 900, jr: true },
    { date: '19 may', from: 'Uno', to: 'Naoshima', how: 'Ferry', fare: 300, jr: false },
    { date: '19 may', from: 'Naoshima', to: '', how: 'Bici eléctrica (1 día)', fare: 1500, jr: false },
    { date: '20 may', from: 'Naoshima', to: 'Teshima → Uno', how: 'Ferries', fare: 1800, jr: false },
    { date: '20 may', from: 'Uno', to: 'Hakata (Fukuoka)', how: 'JR + Shinkansen', fare: 15800, jr: true },
    { date: '22 may', from: 'Tenjin', to: 'Dazaifu (ida y vuelta)', how: 'Nishitetsu', fare: 840, jr: false },
    { date: '23 may', from: 'Hakata', to: 'Nagasaki', how: 'Relay Kamome + Shinkansen', fare: 5500, jr: true },
    { date: '25 may', from: 'Nagasaki', to: 'Naha', how: 'Vuelo doméstico', fare: 25000, jr: false, status: 'reservar' },
    { date: '26 may', from: 'Naha', to: 'Zamami (ida y vuelta)', how: 'Ferry rápido', fare: 6000, jr: false, status: 'reservar' },
    { date: '27 may', from: 'Naha', to: 'Norte de Okinawa (ida y vuelta)', how: 'Tour en bus de un día', fare: 7000, jr: false, status: 'reservar' },
    { date: '28 may', from: 'Naha', to: 'Onna', how: 'Airport Limousine Bus', fare: 1700, jr: false },
    { date: '30 may', from: 'Onna', to: 'Aeropuerto de Naha', how: 'Airport Limousine Bus', fare: 1700, jr: false },
    { date: '30 may', from: 'Naha', to: 'Nagoya', how: 'Vuelo doméstico', fare: 22000, jr: false, status: 'reservar' },
    { date: '31 may', from: 'Nagoya', to: 'Hamburgo (vía Helsinki)', how: 'Finnair', fare: null, jr: false }
  ],
  jrPass14: 80000, // precio del JR Pass 14 días (ordinario), verificar

  // Lugares extra (no están en ningún día todavía)
  extraPlaces: [
    { name: 'Itoshima', jp: '糸島', area: 'fukuoka', cat: 'naturaleza', note: 'Costa con cafés y el torii en el mar de Futamigaura. Tren JR Chikuhi hasta Chikuzen-Maebaru y bus o taxi.', wiki: 'Itoshima', lat: 33.6440, lng: 130.1980 },
    { name: 'Kojima Jeans Street', jp: '児島ジーンズストリート', area: 'setouchi', cat: 'compras', note: 'La capital del denim japonés, a 30 min de Kurashiki.', wiki: 'Japanese denim', lat: 34.4636, lng: 133.8100 },
    { name: 'Okinawa World', jp: 'おきなわワールド', area: 'okinawa', cat: 'visitas', note: 'Cueva de estalactitas y pueblo tradicional. Bueno si llueve.', wikiJa: '玉泉洞', lat: 26.1404, lng: 127.7480 },
    { name: 'Hakata Riverain / Kawabata', jp: '川端商店街', area: 'fukuoka', cat: 'compras', note: 'Galería comercial antigua cubierta.', wiki: 'Kawabata Shopping Arcade', lat: 33.5944, lng: 130.4068 }
  ],

  reservations: [
    { name: 'Vuelos Finnair HAM → NGO / NGO → HAM', when: '16 y 31 may · comprobar que haya vuelo esos días', status: 'pendiente' },
    { name: 'Chichu Art Museum (hora fija)', when: '19 may · entradas online', status: 'pendiente' },
    { name: 'Teshima Art Museum (hora fija)', when: '20 may · entradas online', status: 'pendiente' },
    { name: 'Hotel Wright Style, Naoshima (1 noche)', when: '19 may · reservado en Booking.com · Economy Twin · €125 con desayuno · cancelación gratis hasta el 16 may', status: 'hecho' },
    { name: 'Tour en barco a Gunkanjima', when: '24 may · depende del mar', status: 'pendiente' },
    { name: 'Vuelo Nagasaki → Naha', when: '25 may', status: 'pendiente' },
    { name: 'Ferry a Zamami', when: '26 may', status: 'pendiente' },
    { name: 'Tour en bus al norte de Okinawa (Churaumi, Kouri, Manzamo)', when: '27 may', status: 'pendiente' },
    { name: 'Vuelo Naha → Nagoya', when: '30 may', status: 'pendiente' },
    { name: 'Hoteles (Nagoya, Kurashiki, Fukuoka, Nagasaki, Naha, Onna)', when: '17–30 may', status: 'pendiente' }
  ],

  budget: [
    { name: 'Alojamiento', planned: 320000, spent: 21000 }, // spent: lo ya reservado (Wright Style €125)
    { name: 'Vuelos domésticos y ferries', planned: 90000 },
    { name: 'Trenes y transporte local', planned: 60000 },
    { name: 'Tours y buses en Okinawa', planned: 25000 },
    { name: 'Comida', planned: 160000 },
    { name: 'Entradas y tours', planned: 40000 },
    { name: 'Compras', planned: 150000 }
  ],

  packing: [
    'Pasaportes', 'Ropa ligera + una chaqueta fina',
    'Bañador, gafas de snorkel', 'Protector solar resistente al agua', 'Paraguas plegable / chubasquero',
    'Zapatos fáciles de quitar', 'Toallita de mano', 'Monedero para monedas', 'Bolsita para basura (hay pocas papeleras)',
    'Adaptador de enchufe tipo A (100 V)', 'Batería externa', 'Medicinas básicas', 'eSIM o pocket wifi'
  ],

  phrases: [
    ['Sumimasen', 'Perdón / disculpe', 'すみません'],
    ['Arigatō gozaimasu', 'Muchas gracias', 'ありがとうございます'],
    ['Kore o kudasai', 'Esto, por favor', 'これをください'],
    ['… wa doko desu ka?', '¿Dónde está …?', '…はどこですか'],
    ['Eigo no menyū wa arimasu ka?', '¿Tienen menú en inglés?', '英語のメニューはありますか'],
    ['Okaikei onegaishimasu', 'La cuenta, por favor', 'お会計お願いします'],
    ['Kādo de ii desu ka?', '¿Puedo pagar con tarjeta?', 'カードでいいですか'],
    ['Menzei dekimasu ka?', '¿Puedo comprar libre de impuestos?', '免税できますか'],
    ['Futari desu', 'Somos dos', '二人です']
  ],

  weather: [
    ['Nagoya', '~26° / 16°', 'Templado'],
    ['Kurashiki / Naoshima', '~25° / 15°', 'Zona de las más secas de Japón'],
    ['Fukuoka', '~25° / 17°', 'Lluvias suelen empezar a primeros de junio'],
    ['Nagasaki', '~24° / 17°', 'Puede llover algo más'],
    ['Okinawa', '~28° / 23°', 'Época de lluvias: chubascos ~1 de cada 2 días, mar a ~25°']
  ],

  emergency: [
    ['Policía', '110'],
    ['Ambulancia / bomberos', '119'],
    ['Japan Visitor Hotline (JNTO, 24 h)', '050-3816-2787'],
    ['Embajada en Tokio', '[añadir]'],
    ['Seguro de viaje', '[añadir]']
  ]
};
