// Versión "Nuevo orden": llegada a Tokio Narita, Okinawa primero y final en Nagoya.
// Reutiliza los lugares de data.js (versión original) y solo cambia orden, trayectos y hoteles.
(function () {
  const O = window.TRIP;
  const day = (d) => O.days.find((x) => x.date === d);
  const stop = (d, name, extra) => Object.assign({}, day(d).items.find((i) => i.name === name), extra || {});
  const NAHA = '[Hotel en Naha] (capital de Okinawa, junto al aeropuerto)';
  const ONNA = '[Resort en Onna] (costa de playas de Okinawa, 1 h al norte de Naha)';
  const FUK = '[Hotel en Tenjin o Hakata] (barrios céntricos de Fukuoka)';
  const NGS = '[Hotel cerca de Nagasaki Station] (estación central de Nagasaki)';
  const NGO = '[Hotel en Nagoya] (cerca de la estación o de Sakae, el centro)';

  window.TRIP_NUEVO = Object.assign({}, O, {
    subtitle: 'Okinawa · Fukuoka · Nagasaki · Setouchi · Nagoya',
    departure: '2027-05-16T08:35:00+02:00',

    bases: [
      { area: 'okinawa',  label: 'Naha 那覇',           dates: '17–20 may', nights: 3 },
      { area: 'okinawa',  label: 'Onna 恩納 (Okinawa)', dates: '20–22 may', nights: 2 },
      { area: 'fukuoka',  label: 'Fukuoka 福岡',        dates: '22–25 may', nights: 3 },
      { area: 'nagasaki', label: 'Nagasaki 長崎',       dates: '25–27 may', nights: 2 },
      { area: 'setouchi', label: 'Okayama · Kurashiki · Naoshima', dates: '27–29 may', nights: 2 },
      { area: 'nagoya',   label: 'Nagoya 名古屋',       dates: '29–31 may', nights: 2 }
    ],

    days: [
      { date: '2027-05-16', area: 'travel', title: 'Salida desde Hamburgo', hotel: 'Avión',
        weather: null, rain: null,
        items: [
          { type: 'leg', time: '08:35', text: 'Finnair Hamburgo → Helsinki' },
          { type: 'leg', time: 'tarde', text: 'Finnair Helsinki → Tokio Narita, vuelo nocturno · llega 07:15 del 17' }
        ] },
      { date: '2027-05-17', area: 'okinawa', title: 'Llegada a Tokio y vuelo a Okinawa', hotel: NAHA,
        weather: [28, 23], rain: 'Día de viaje, sin planes.',
        items: [
          { type: 'stop', time: '07:15', name: 'Llegada a Narita', jp: '成田空港', note: 'Inmigración con Visit Japan Web. Comprar Suica. En el mostrador de Yamato (Kuroneko) mandar las maletas grandes al hotel de Fukuoka con fecha de entrega 22 may. Seguir solo con maleta de cabina.', wiki: 'Narita International Airport', lat: 35.7720, lng: 140.3929, cat: 'transporte' },
          { type: 'leg', time: '13:00', text: 'Jetstar Narita → Naha · llega 16:10 · solo equipaje de mano · [por reservar]' },
          { type: 'leg', time: '16:45', text: 'Yui Rail (monorraíl, acepta Suica) del aeropuerto al hotel · ~15 min' },
          stop('2027-05-25', 'Mercado Makishi', { time: '19:00', note: 'Compras el pescado abajo y te lo cocinan arriba. Cena fácil el primer día.' })
        ] },
      { date: '2027-05-18', area: 'okinawa', title: 'Naha: Shuri y Kokusai-dori', hotel: NAHA,
        weather: [28, 23], rain: 'Shuri en parte cubierto; Heiwa-dori y Makishi son galerías techadas.',
        items: [
          stop('2027-05-28', 'Castillo de Shuri', { time: '10:00', note: 'En reconstrucción tras el incendio de 2019. Yui Rail hasta Shuri.' }),
          stop('2027-05-25', 'Kokusai-dori', { time: '14:00' }),
          stop('2027-05-26', 'Cena: comida de Okinawa', { time: '19:00' })
        ] },
      { date: '2027-05-19', area: 'okinawa', title: 'Islas Kerama (excursión en barco)', hotel: NAHA,
        weather: [28, 23], rain: 'Si el mar está malo, cambiar con el día 18 o ir a Okinawa World (cueva, interior).',
        items: day('2027-05-26').items.filter((i) => !/^Cena/.test(i.name || '')) },
      { date: '2027-05-20', area: 'okinawa', title: 'Bus al resort en Onna', hotel: ONNA,
        weather: [28, 23], rain: 'Mihama American Village en Chatan (taxi ~30 min): tiendas y cafés.',
        items: [
          { type: 'leg', time: '10:00', text: 'Airport Limousine Bus Naha → resort en Onna (para en la puerta) · ~1 h 15 · ~¥1.700' },
          stop('2027-05-29', 'Playa y piscina del resort', { time: '12:00', note: 'Check-in, playa y atardecer.' }),
          stop('2027-05-29', 'Mihama American Village', { time: '17:00' })
        ] },
      { date: '2027-05-21', area: 'okinawa', title: 'Norte de Okinawa', hotel: ONNA,
        weather: [28, 23], rain: 'El acuario es interior y ocupa medio día.',
        items: [
          { type: 'leg', time: '08:30', text: 'Tour de un día al norte (varios recogen en hoteles de Onna) o bus Yanbaru Express hasta el acuario · reservar' },
          stop('2027-05-27', 'Okinawa Churaumi Aquarium', { time: '10:00' }),
          stop('2027-05-27', 'Isla Kouri', { time: '14:30' }),
          stop('2027-05-27', 'Cabo Manzamo', { time: '17:30', note: 'Ya en Onna, cerca del resort: acantilado al atardecer, paseo corto y llano.' })
        ] },
      { date: '2027-05-22', area: 'fukuoka', title: 'Vuelo a Fukuoka', hotel: FUK,
        weather: [25, 17], rain: 'Canal City es todo cubierto.',
        items: [
          { type: 'leg', time: '08:30', text: 'Airport Limousine Bus Onna → aeropuerto de Naha · ~1 h 30 · ~¥1.700' },
          { type: 'leg', time: '12:00', text: 'Vuelo Naha → Fukuoka (directo, ANA y otras, muchos al día) · ~1 h 45 · [por reservar]' },
          { type: 'leg', time: '14:00', text: 'Metro aeropuerto → Hakata · 5 min' },
          { type: 'stop', time: '15:00', name: 'Hotel en Fukuoka', jp: '博多駅', note: 'Recoger las maletas grandes enviadas desde Narita.', wiki: 'Hakata Station', lat: 33.5902, lng: 130.4207, cat: 'hotel' },
          stop('2027-05-22', 'Canal City Hakata', { time: '16:00' }),
          stop('2027-05-21', 'Yatai de Nakasu', { time: '19:30' })
        ] },
      { date: '2027-05-23', area: 'fukuoka', title: 'Fukuoka: día de shopping', hotel: FUK,
        weather: [25, 17], rain: day('2027-05-21').rain,
        items: day('2027-05-21').items.filter((i) => i.name !== 'Yatai de Nakasu').concat([
        ]) },
      { date: '2027-05-24', area: 'fukuoka', title: 'Hakata y Dazaifu', hotel: FUK,
        weather: [25, 17], rain: day('2027-05-22').rain,
        items: day('2027-05-22').items.filter((i) => i.name !== 'Canal City Hakata').concat([
          { type: 'leg', time: '22:00', text: 'Hacer maletas: las grandes (con las compras) se mandan mañana a Nagoya; a Nagasaki y Setouchi solo cabina' }
        ]) },
      { date: '2027-05-25', area: 'nagasaki', title: 'Nagasaki histórico', hotel: NGS,
        weather: [24, 17], rain: day('2027-05-23').rain,
        items: [{ type: 'leg', time: '08:30', text: 'En la recepción del hotel de Fukuoka: maletas grandes por Yamato al hotel de Nagoya con fecha de entrega 29 may' }].concat(day('2027-05-23').items) },
      { date: '2027-05-26', area: 'nagasaki', title: 'Gunkanjima y Parque de la Paz', hotel: NGS,
        weather: [24, 17], rain: day('2027-05-24').rain, items: day('2027-05-24').items },
      { date: '2027-05-27', area: 'setouchi', title: 'Okayama y Kurashiki', hotel: '[Ryokan u hotel en Bikan] (barrio histórico de Kurashiki)',
        weather: [25, 15], rain: day('2027-05-18').rain,
        items: [
          { type: 'leg', time: '07:45', text: 'Shinkansen Nagasaki → Takeo-Onsen · Relay Kamome → Hakata · Shinkansen → Okayama · ~3 h 30 · maletas en taquillas de la estación' },
          { type: 'leg', time: '11:30', text: 'Tranvía de Okayama a Shiroshita (~5 min, acepta Suica)' },
          stop('2027-05-18', 'Jardín Kōraku-en', { time: '11:45' }),
          stop('2027-05-18', 'Almuerzo: bara-zushi', { time: '13:00' }),
          stop('2027-05-18', 'Castillo de Okayama', { time: '14:00' }),
          { type: 'leg', time: '15:00', text: 'Recoger maletas · JR Sanyo Line Okayama → Kurashiki · 17 min · ~¥330' },
          stop('2027-05-18', 'Barrio histórico Bikan', { time: '15:30' }),
          stop('2027-05-18', 'Ohara Museum of Art', { time: '16:00' }),
          stop('2027-05-18', 'Kurashiki Denim Street', { time: '17:00', note: 'Denim japonés.' }),
          stop('2027-05-18', 'Cena: mariscos del mar interior', { time: '19:00' })
        ] },
      { date: '2027-05-28', area: 'setouchi', title: 'Naoshima, la isla del arte', hotel: 'Hotel Wright Style (isla de Naoshima) · mover la reserva del 19 al 28 may',
        weather: [25, 16], rain: day('2027-05-19').rain, items: day('2027-05-19').items },
      { date: '2027-05-29', area: 'nagoya', title: 'Teshima y tren a Nagoya', hotel: NGO,
        weather: [26, 16], rain: 'El museo es interior; el resto es transporte.',
        items: [
          day('2027-05-20').items[0],
          day('2027-05-20').items[1],
          { type: 'leg', time: '13:00', text: 'Ferry Teshima → Uno · JR a Okayama · Shinkansen Nozomi a Nagoya ~1 h 40' },
          { type: 'stop', time: '17:30', name: 'Llegada a Nagoya', jp: '名古屋駅', note: 'Recoger en el hotel las maletas enviadas desde Fukuoka.', wiki: 'Nagoya Station', lat: 35.1709, lng: 136.8815, cat: 'hotel' }
        ] },
      { date: '2027-05-30', area: 'nagoya', title: 'Nagoya: compras fuertes', hotel: NGO,
        weather: [26, 16], rain: 'Sakae tiene centros comerciales subterráneos.',
        items: [
          { type: 'stop', time: '10:30', name: 'Osu Kannon y galería comercial de Osu', jp: '大須商店街', note: 'Calles techadas con tiendas de segunda mano, anime, electrónica y comida callejera.', wiki: 'Ōsu Kannon', lat: 35.1595, lng: 136.9016, cat: 'compras' },
          { type: 'stop', time: '14:00', name: 'Sakae', jp: '栄', note: 'Grandes almacenes (Matsuzakaya, Mitsukoshi, Parco) y tiendas tax-free.', wiki: 'Sakae, Nagoya', lat: 35.1700, lng: 136.9085, cat: 'compras' },
          { type: 'stop', time: '19:00', name: 'Cena: hitsumabushi', jp: 'ひつまぶし', note: 'Anguila a la parrilla, el plato típico de Nagoya. [Restaurante por elegir]', wiki: 'Hitsumabushi', lat: 35.1690, lng: 136.9060, cat: 'comida' }
        ] },
      { date: '2027-05-31', area: 'nagoya', title: 'Último día y vuelo de noche', hotel: 'Avión',
        weather: [26, 16], rain: null,
        items: [
          { type: 'stop', time: '11:00', name: 'Últimas compras en la estación', jp: '名古屋駅', note: 'JR Gate Tower y Takashimaya. Dejar las maletas en el hotel tras el check-out.', wiki: 'Nagoya Station', lat: 35.1709, lng: 136.8815, cat: 'compras' },
          { type: 'leg', time: '18:30', text: 'Recoger maletas · Meitetsu μSKY a Centrair · 28 min' },
          { type: 'stop', time: '19:15', name: 'Centrair', jp: '中部国際空港', note: 'Cena en el aeropuerto y facturar.', wiki: 'Chūbu Centrair International Airport', lat: 34.8584, lng: 136.8054, cat: 'transporte' },
          { type: 'leg', time: '22:50', text: 'Finnair Nagoya → Helsinki → Hamburgo · llega 07:50 del 1 jun' }
        ] }
    ],

    legs: [
      { date: '16 may', from: 'Hamburgo', to: 'Tokio Narita (vía Helsinki)', how: 'Finnair (ida y vuelta "open-jaw" ~€890 por persona)', fare: null, jr: false, status: 'reservar' },
      { date: '17 may', from: 'Narita', to: 'Hotel de Fukuoka (entrega 22 may)', how: 'Yamato: 2 maletas grandes (~¥3.000 cada una)', fare: 6000, jr: false },
      { date: '17 may', from: 'Narita', to: 'Naha', how: 'Jetstar (~€60)', fare: 10000, jr: false, status: 'reservar' },
      { date: '19 may', from: 'Naha', to: 'Zamami (ida y vuelta)', how: 'Ferry rápido', fare: 6000, jr: false, status: 'reservar' },
      { date: '20 may', from: 'Naha', to: 'Onna', how: 'Airport Limousine Bus', fare: 1700, jr: false },
      { date: '21 may', from: 'Onna', to: 'Norte de Okinawa (ida y vuelta)', how: 'Tour o bus Yanbaru Express', fare: 7000, jr: false, status: 'reservar' },
      { date: '22 may', from: 'Onna', to: 'Aeropuerto de Naha', how: 'Airport Limousine Bus', fare: 1700, jr: false },
      { date: '22 may', from: 'Naha', to: 'Fukuoka', how: 'Vuelo doméstico (~€82)', fare: 14000, jr: false, status: 'reservar' },
      { date: '24 may', from: 'Tenjin', to: 'Dazaifu (ida y vuelta)', how: 'Nishitetsu', fare: 840, jr: false },
      { date: '25 may', from: 'Hotel de Fukuoka', to: 'Hotel de Nagoya (entrega 29 may)', how: 'Yamato: 2 maletas grandes', fare: 5000, jr: false },
      { date: '25 may', from: 'Hakata', to: 'Nagasaki', how: 'Relay Kamome + Shinkansen', fare: 5500, jr: true },
      { date: '27 may', from: 'Nagasaki', to: 'Okayama', how: 'Shinkansen + Relay Kamome + Shinkansen', fare: 20500, jr: true },
      { date: '27 may', from: 'Okayama', to: 'Kurashiki', how: 'JR Sanyo Line', fare: 330, jr: true },
      { date: '28 may', from: 'Kurashiki', to: 'Uno', how: 'JR local', fare: 900, jr: true },
      { date: '28 may', from: 'Uno', to: 'Naoshima', how: 'Ferry', fare: 300, jr: false },
      { date: '28 may', from: 'Naoshima', to: '', how: 'Bici eléctrica (1 día)', fare: 1500, jr: false },
      { date: '29 may', from: 'Naoshima', to: 'Teshima → Uno', how: 'Ferries', fare: 1800, jr: false },
      { date: '29 may', from: 'Uno', to: 'Nagoya', how: 'JR + Shinkansen Nozomi', fare: 12200, jr: true },
      { date: '31 may', from: 'Nagoya', to: 'Centrair', how: 'Meitetsu μSKY', fare: 1250, jr: false },
      { date: '31 may', from: 'Nagoya', to: 'Hamburgo (vía Helsinki)', how: 'Finnair 22:50', fare: null, jr: false }
    ],

    reservations: [
      { name: 'Vuelos Finnair HAM → Narita / Nagoya → HAM', when: '16 y 31 may', status: 'pendiente' },
      { name: 'Vuelo Jetstar Narita → Naha', when: '17 may · 13:00', status: 'pendiente' },
      { name: 'Ferry a Zamami', when: '19 may', status: 'pendiente' },
      { name: 'Tour o bus al norte de Okinawa (Churaumi, Kouri)', when: '21 may', status: 'pendiente' },
      { name: 'Vuelo Naha → Fukuoka', when: '22 may', status: 'pendiente' },
      { name: 'Tour en barco a Gunkanjima', when: '26 may · depende del mar', status: 'pendiente' },
      { name: 'Mover Hotel Wright Style, Naoshima, al 28 may', when: 'ahora reservado para el 19 may · ver disponibilidad antes de cancelar', status: 'pendiente' },
      { name: 'Chichu Art Museum (hora fija)', when: '28 may · entradas online', status: 'pendiente' },
      { name: 'Teshima Art Museum (hora fija)', when: '29 may · entradas online', status: 'pendiente' },
      { name: 'Avisar a los hoteles de Fukuoka y Nagoya que llegan maletas por Yamato', when: 'Fukuoka 22 may · Nagoya 29 may · por email al reservar', status: 'pendiente' },
      { name: 'Hoteles (Naha, Onna, Fukuoka, Nagasaki, Kurashiki)', when: '17–28 may', status: 'pendiente' }
    ],

    budget: O.budget.map((b) => b.name === 'Alojamiento' ? { name: b.name, planned: b.planned } : b)
  });
})();
