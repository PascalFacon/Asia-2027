/* Asia 2027: alle keuzes waarover gestemd wordt.
   Per categorie (een hotel of een activiteitsmoment) minstens 3 opties.
   De optie met default:true is het oorspronkelijke voorstel (wint bij gelijke stand).
   Teksten zijn eigen HTML (vertrouwd); stemdata van de server wordt nooit als HTML ingevoegd. */

(function () {
  const C = 'https://commons.wikimedia.org/wiki/';
  /* Rechtstreeks naar de thumbnailserver van Wikimedia (hash = md5 van de bestandsnaam), zonder omleiding. */
  const photo = (file, alt, author, caption, license, hash) => ({
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/' + hash + '/' + file + '/960px-' + file,
    page: C + 'File:' + file, alt, author, caption, license
  });
  const maps = q => 'https://maps.google.com/?q=' + encodeURIComponent(q);

  window.TRIP = {
    travelers: [
      { id: 'pascal', name: 'Pascal' },
      { id: 'anneleen', name: 'Anneleen' },
      { id: 'mathieu', name: 'Mathieu' },
      { id: 'louise', name: 'Louise' },
      { id: 'aurelie', name: 'Aurélie' },
      { id: 'roan', name: 'Roan' }
    ],
    stops: [
      { id: 'seoul', name: 'Seoul' },
      { id: 'okinawa', name: 'Okinawa' },
      { id: 'singapore', name: 'Singapore' }
    ],
    categories: [

      /* ================= SEOUL ================= */
      {
        id: 'seoul-hotel', kind: 'hotel', stop: 'seoul',
        when: 'di 6 tot vr 9 juli · 3 nachten', title: 'Verblijf in Seoul',
        options: [
          {
            id: 'somerset', default: true, name: 'Somerset Palace Seoul', short: 'Somerset Palace (Jongno)',
            type: 'Appartementhotel · 3 nachten',
            url: 'https://www.discoverasr.com/en/somerset-serviced-residence/korea-south/somerset-palace-seoul',
            addr: '7 Yulgok-ro 2-gil, Jongno-gu, Seoul 03143', map: 'Somerset Palace Seoul, 7 Yulgok-ro 2-gil, Jongno-gu, Seoul',
            phone: '+82 2 6730 8888',
            photo: photo('Jogye-sa_Buddhist_temple%2C_Seoul_%2818%29_%2840419364494%29.jpg', 'Jogyesa-tempel naast het hotel', 'Richard Mortel', 'Jogyesa, naast het hotel', 'CC BY 2.0', '2/25'),
            desc: 'Ascott-appartementen met keuken, wasmachine en droogkast, plus een buitenzwembad op het dak in de zomer. Twee units: een <strong>2-Bedroom Executive</strong> (80 m², tot 4 personen) voor de vier jongeren en een <strong>Deluxe Room Twin</strong> voor Pascal en Anneleen, op dezelfde verdieping. Tegenover Gyeongbokgung; Bukchon, Insadong en Jogyesa op wandelafstand. Metro Anguk (lijn 3) en Gwanghwamun (lijn 5).',
            pills: [['check-in 15:00'], ['dakzwembad'], ['vanaf ca. $188/nacht voor 2 (Expedia, dec. 2026)']],
            ta: 'Somerset Palace Seoul', book: 'Somerset Palace Seoul, 2 units'
          },
          {
            id: 'orakai', name: 'Orakai Insadong Suites', short: 'Orakai Insadong Suites',
            photo: photo('2012-05-11_Insadong_03.jpg', 'Orakai Insadong Suites', 'Mario Sánchez Prada', 'Insadong, om de hoek van het hotel', 'CC BY-SA 2.0', 'b/b0'),
            type: 'Appartementhotel · 3 nachten',
            addr: '18 Insadong 4-gil, Jongno-gu, Seoul', map: 'Orakai Insadong Suites, 18 Insadong 4-gil, Jongno-gu, Seoul',
            desc: 'Vroeger Fraser Suites Insadong. Appartementen met keuken en een binnenzwembad. Er zijn ook appartementen met drie en vier slaapkamers; dat met vier slaapkamers staat opgegeven voor zes personen, dus iedereen onder één dak. Insadong ligt voor de deur, Gyeongbokgung en Bukchon op een kwartier wandelen. Let op: voor elke extra persoon vanaf 6 jaar rekent het hotel een toeslag bij het inchecken.',
            pills: [['1 appartement voor 6 (4 slaapkamers)'], ['binnenzwembad'], ['toeslag extra personen']],
            ta: 'Orakai Insadong Suites Seoul', book: 'Orakai Insadong Suites, appartement 4 slaapkamers'
          },
          {
            id: 'marriott-yeouido', name: 'Marriott Executive Apartments Seoul', short: 'Marriott Executive Apartments (Yeouido)',
            photo: photo('Yeouido_1.jpg', 'Marriott Executive Apartments Seoul', 'kallerna', 'Yeouido, de wijk van het hotel', 'CC BY-SA 4.0', '3/38'),
            type: 'Appartementhotel · 3 nachten · Marriott Bonvoy',
            url: 'https://www.marriott.com/en-us/hotels/seler-yeouido-park-centre-seoul-marriott-executive-apartments/overview/',
            addr: 'Yeouido Park Centre, Yeongdeungpo-gu, Seoul', map: 'Marriott Executive Apartments Seoul Yeouido',
            phone: '+82 2 2090 8000',
            desc: 'Bonvoy-punten. Appartementen met keuken, wasmachine en droogkast, binnenzwembad. Een Executive Suite met drie slaapkamers staat opgegeven voor zes personen. Aan het Yeouido-park, 10 minuten wandelen van metro Yeouido (lijnen 5 en 9) en vlak bij de Han. Nadeel: verder van de paleizen, ongeveer 15 minuten met lijn 5 naar Gwanghwamun.',
            pills: [['1 suite voor 6 (3 slaapkamers)'], ['binnenzwembad'], ['check-out 12:00']],
            ta: 'Marriott Executive Apartments Seoul', book: 'Marriott Executive Apartments Seoul, suite 3 slaapkamers'
          }
        ]
      },
      {
        id: 's-di-avond', kind: 'act', stop: 'seoul', day: 2,
        when: 'Dinsdag 6 juli · avond', title: 'Eerste avond in Seoul', note: 'Reisdag: dit is de enige activiteit.',
        options: [
          {
            id: 'gwangjang', default: true, name: 'Gwangjang-markt', short: 'avond Gwangjang-markt',
            type: 'Avondeten', url: maps('Gwangjang Market Seoul'),
            addr: '88 Changgyeonggung-ro, Jongno-gu · metro Jongno 5-ga (lijn 1)',
            photo: photo('Gwangjang_Market%2C_Seoul_02.jpg', 'Gwangjang-markt', 'Bgag', '', 'CC0', '8/81'),
            desc: 'De oudste overdekte markt van Seoul. Ga aan de toog zitten bij een kraam: <em>bindaetteok</em> (mungbonenpannenkoek), <em>mayak gimbap</em>, <em>tteokbokki</em>, en voor de durvers <em>yukhoe</em> (rauw rundvlees). Kies kraampjes met prijzen op het bord; er zijn klachten over toeristenprijzen bij een paar stands. Erheen wandelen langs de Cheonggyecheon.',
            pills: [['goedkoop', 'free']], ta: 'Gwangjang Market Seoul'
          },
          {
            id: 'myeongdong', name: 'Myeongdong: eetkraampjes bij avond', short: 'avond Myeongdong',
            photo: photo('Myeong-dong_Night_view_201604.jpg', 'Myeongdong: eetkraampjes bij avond', 'Wpcpey', '', 'CC BY 3.0', '4/4b'),
            type: 'Avondeten', url: maps('Myeongdong Street Food Seoul'),
            addr: 'metro Myeongdong (lijn 4) of 20 minuten wandelen',
            desc: 'In de winkelstraten van Myeongdong staan vanaf de late namiddag tientallen eetkraampjes: tteokbokki, kaashotdogs, gegrilde kreeft, <em>hotteok</em> (gevulde pannenkoekjes). Druk en toeristisch, maar makkelijk met zes: iedereen eet wat hij wil. Wie nog kan, duikt een cosmeticawinkel in.',
            pills: [['goedkoop', 'free']], ta: 'Myeongdong Street Food Seoul'
          },
          {
            id: 'nseoultower', name: 'N Seoul Tower bij zonsondergang', short: 'avond N Seoul Tower',
            photo: photo('N_Seoul_Tower_%2813952097192%29.jpg', 'N Seoul Tower bij zonsondergang', 'Eugene Lim', '', 'CC BY 2.0', 'c/cc'),
            type: 'Uitzicht', url: maps('N Seoul Tower'),
            addr: 'Namsan · kabelbaan of Namsan-bus 01 vanuit het centrum',
            desc: 'De toren op de Namsan-heuvel, met het hek vol liefdesslotjes. Met de kabelbaan of de bus naar boven en de stad zien aanfloepen; zonsondergang rond 19:55. Het terras rond de toren is gratis, het observatorium binnen is betalend. Avondeten op het terras of beneden in Myeongdong.',
            pills: [['terras gratis, observatorium betalend']], ta: 'N Seoul Tower'
          }
        ]
      },
      {
        id: 's-wo-ochtend', kind: 'act', stop: 'seoul', day: 3,
        when: 'Woensdag 7 juli · ochtend', title: 'Ochtend in Seoul',
        options: [
          {
            id: 'gyeongbokgung', default: true, name: 'Gyeongbokgung en Bukchon', short: 'Gyeongbokgung, Bukchon',
            type: 'Ochtend · vanaf 09:00', url: maps('Gyeongbokgung Palace'),
            addr: '2 minuten van Somerset Palace',
            photo: photo('Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg', 'Troonzaal Geunjeongjeon in Gyeongbokgung', 'Basile Morin', '', 'CC BY-SA 4.0', 'a/a4'),
            desc: 'Het grootste paleis, open vanaf 09:00; ga vroeg, voor de hitte en de groepen. De wisseling van de wacht aan de Gwanghwamun-poort is om 10:00. Daarna via Samcheong-dong omhoog door de hanok-straatjes van <strong>Bukchon</strong> en lunch in Samcheong-dong. Gyeongbokgung is dinsdag dicht; in de rode zone van Bukchon mogen toeristen alleen van 10:00 tot 17:00 (boete ₩100.000).',
            pills: [['₩3.000 pp']], ta: 'Gyeongbokgung Palace'
          },
          {
            id: 'hanbok', name: 'In hanbok door Gyeongbokgung en Bukchon', short: 'Gyeongbokgung in hanbok',
            photo: photo('Gyeongbokgung_Mar_2025_138.jpg', 'In hanbok door Gyeongbokgung en Bukchon', 'Epicgenius', 'bezoekers in hanbok op het paleisplein', 'CC BY-SA 4.0', 'f/f7'),
            type: 'Ochtend · vanaf 09:00', url: maps('Hanbok rental Gyeongbokgung'),
            addr: 'verhuurwinkels rond het paleis',
            desc: 'Dezelfde route, maar in traditionele kledij. Rond het paleis zitten tientallen verhuurwinkels: je kiest een hanbok, laat eventueel je haar doen en houdt hem een paar uur. Wie een hanbok draagt, mag gratis het paleis in. Leuk voor de foto’s; wie niet wil, gaat in gewone kleren mee. Zelfde regels: Gyeongbokgung dinsdag dicht, Bukchon rode zone 10:00 tot 17:00.',
            pills: [['huur per paar uur, prijs per winkel'], ['paleis gratis in hanbok', 'free']], ta: 'Hanbok rental Gyeongbokgung'
          },
          {
            id: 'museum-korea', name: 'National Museum of Korea', short: 'National Museum of Korea',
            photo: photo('Front_view_of_national_museum_of_korea.jpg', 'National Museum of Korea', 'Jinah78', '', 'CC BY-SA 3.0', '3/32'),
            type: 'Ochtend · regenbestendig', url: maps('National Museum of Korea'),
            addr: 'metro Ichon (lijn 4)',
            desc: 'Het grootste museum van het land, gratis, met een park en een vijver ervoor. Goed bij een moessonbui: alles binnen, met airco. Hoogtepunten: de gouden kronen van het Silla-rijk en de twee peinzende boeddhabeelden in de donkere zaal “Room of Quiet Contemplation”.',
            pills: [['gratis', 'free'], ['regenbestendig']], ta: 'National Museum of Korea'
          }
        ]
      },
      {
        id: 's-wo-middag', kind: 'act', stop: 'seoul', day: 3,
        when: 'Woensdag 7 juli · namiddag', title: 'Namiddag in Seoul',
        options: [
          {
            id: 'secret-garden', default: true, name: 'Changdeokgung en de Secret Garden (Huwon)', short: 'Secret Garden',
            type: 'Namiddag · Engelse rondleiding 14:30', url: maps('Changdeokgung Palace'),
            addr: 'metro Anguk (lijn 3), uitgang 3',
            photo: photo('Changdeokgung%2C_Seoul_-_Changdeokgung3136.jpg', 'Buyongji-vijver in de Secret Garden', 'lumoplank', '', 'CC0', '3/3c'),
            desc: 'Het mooiste paleis van de vijf, met de koninklijke tuin erachter. De tuin kan alleen met een rondleiding van 90 minuten, met beperkte plaatsen; de Engelse sessies raken snel volzet. Boek via de officiële paleissite (royal.khs.go.kr). Stevige schoenen: het is heuvelachtig.',
            pills: [['reserveren', 'book'], ['paleis ₩3.000 + tuin ₩5.000 pp (2026)']],
            ta: 'Changdeokgung Secret Garden', book: 'Secret Garden Changdeokgung, Engels 14:30', bookWhen: 'Zodra online'
          },
          {
            id: 'lotteworld', name: 'Lotte World Adventure (After4-ticket)', short: 'Lotte World',
            photo: photo('Lotte_World.jpg', 'Lotte World Adventure (After4-ticket)', 'SJ Yang', '', 'CC BY-SA 2.0', '9/9a'),
            type: 'Namiddag en avond · pretpark', url: maps('Lotte World Adventure'),
            addr: 'metro Jamsil (lijnen 2 en 8), ca. 35 minuten',
            desc: 'Een groot, grotendeels overdekt pretpark, met een buitendeel (Magic Island) aan het Seokchon-meer. Met het After4-ticket mag je vanaf 16:00 binnen tot sluitingstijd, met parade en lichtshow ’s avonds. Regenbestendig. Wint dit, dan blijven we ’s avonds in Jamsil: de avondkeuze verschuift dan.',
            pills: [['After4 ₩55.000 pp volle prijs (2026), online goedkoper'], ['reserveren', 'book']],
            ta: 'Lotte World Adventure Seoul', book: 'Lotte World After4-tickets', bookWhen: 'Een week vooraf'
          },
          {
            id: 'coex', name: 'Starfield-bibliotheek en Bongeunsa', short: 'Starfield-bibliotheek, Bongeunsa',
            photo: photo('Seoul%2C_Gangnam_District%2C_COEX_Mall%2C_Starfield_Library.jpg', 'Starfield-bibliotheek en Bongeunsa', 'Dr. Thomas Liptak', '', 'CC BY-SA 4.0', 'a/a1'),
            type: 'Namiddag · binnen en gratis', url: maps('Starfield Library COEX'),
            addr: 'metro Samseong (lijn 2) of Bongeunsa (lijn 9)',
            desc: 'De Starfield-bibliotheek in het COEX-winkelcentrum, met boekenkasten van 13 meter hoog, is gratis en een bekende fotoplek. Aan de overkant ligt Bongeunsa, een boeddhistische tempel uit de 8e eeuw tussen de torens van Gangnam. Airco en tempelstilte op een warme dag.',
            pills: [['gratis', 'free']], ta: 'Starfield Library Seoul'
          }
        ]
      },
      {
        id: 's-wo-avond', kind: 'act', stop: 'seoul', day: 3,
        when: 'Woensdag 7 juli · avond', title: 'Avond in Seoul',
        options: [
          {
            id: 'hongdae', default: true, name: 'Hongdae en Yeonnam-dong', short: 'Hongdae',
            photo: photo('20260829_%EB%A7%88%ED%8F%AC%EA%B5%AC_%ED%99%8D%EB%8C%80%EB%A1%9C%EB%93%9C4.jpg', 'Hongdae en Yeonnam-dong', 'Striker9498', '', 'CC0', 'd/dd'),
            type: 'Avond · Koreaanse BBQ', url: maps('Gyeongui Line Forest Park Yeonnam-dong'),
            addr: 'metro Hongik Univ. (lijn 2, AREX)',
            desc: 'De studentenwijk: straatmuzikanten, kleine winkels, fotohokjes. Wandel door het Gyeongui Line Forest Park naar Yeonnam-dong. Eet Koreaanse BBQ (<em>samgyeopsal</em>) op een plek waar je zelf grilt; voor zes is een tafel meestal snel geregeld. Terug met lijn 2 en 5, of twee taxi’s.',
            pills: [], ta: 'Hongdae Seoul'
          },
          {
            id: 'ddp', name: 'Dongdaemun Design Plaza bij avond', short: 'DDP bij avond',
            photo: photo('Dongdaemun_Design_Plaza_-_DDP2369.jpg', 'Dongdaemun Design Plaza bij avond', 'lumoplank', '', 'CC0', '3/30'),
            type: 'Avond', url: maps('Dongdaemun Design Plaza'),
            addr: 'metro Dongdaemun History & Culture Park (lijnen 2, 4, 5)',
            desc: 'Het zilveren, golvende gebouw van architecte Zaha Hadid is ’s avonds verlicht en vrij toegankelijk, met wandelpaden over het dak. Rondom liggen modewinkelcentra die tot laat open zijn. Eten in de straatjes achter het station, met Koreaanse en Centraal-Aziatische eethuisjes. Dicht bij de basis.',
            pills: [['gratis', 'free']], ta: 'Dongdaemun Design Plaza'
          },
          {
            id: 'banpo', name: 'Regenboogfontein van de Banpo-brug', short: 'Banpo-regenboogfontein',
            photo: photo('Banpo_Bridge_Moonlight_Rainbow_Fountain_at_night_-_2023-08-14.jpg', 'Regenboogfontein van de Banpo-brug', 'Wvdp', '', 'CC0', 'b/bf'),
            type: 'Avond · aan de Han', url: maps('Banpo Hangang Park'),
            addr: 'Banpo Hangang Park · metro Express Bus Terminal (lijnen 3, 7, 9), 15 min wandelen',
            desc: 'De langste brugfontein ter wereld: honderden spuiters langs de Banpo-brug, met muziek en gekleurd licht. Gratis, van maart tot oktober elke avond, telkens zo’n 20 minuten. Ga op het gras zitten met ramyeon en kip uit de convenience store. De uren wisselen per seizoen: vooraf nakijken.',
            pills: [['gratis', 'free']], ta: 'Banpo Bridge Moonlight Rainbow Fountain'
          }
        ]
      },
      {
        id: 's-do-ochtend', kind: 'act', stop: 'seoul', day: 4,
        when: 'Donderdag 8 juli · ochtend', title: 'Ochtend in Seoul',
        options: [
          {
            id: 'inwangsan', default: true, name: 'Inwangsan en de oude stadsmuur, lunch in Tongin', short: 'Inwangsan, Tongin-markt',
            type: 'Vroege ochtend · 07:30', url: maps('Inwangsan Mountain Seoul'),
            addr: 'start aan Sajik-park, 15 min wandelen of metro Gyeongbokgung (lijn 3)',
            photo: photo('Seoul_Wall_with_the_N_Seoul_Tower_in_the_Background.jpg', 'Stadsmuur op Inwangsan', 'Ethan Doyle White', '', 'CC BY-SA 4.0', '0/02'),
            desc: 'Een korte bergwandeling (338 m) langs de middeleeuwse stadsmuur, met uitzicht over het paleis en de stad, ongeveer 2 uur heen en terug. Vroeg vertrekken voor de hitte, water meenemen; bij regen overslaan. Lunch aan de voet van de berg op de <strong>Tongin-markt</strong>: met houten munten stel je bij de kraampjes je eigen lunchbox (<em>dosirak</em>) samen. Openingsdagen nakijken.',
            pills: [['gratis', 'free']], ta: 'Inwangsan Seoul'
          },
          {
            id: 'seoullo', name: 'Seoullo 7017 en Namdaemun-markt', short: 'Seoullo, Namdaemun-markt',
            photo: photo('Seoullo_7017_02.jpg', 'Seoullo 7017 en Namdaemun-markt', '분당선M', '', 'CC BY-SA 3.0', 'a/a4'),
            type: 'Ochtend', url: maps('Seoullo 7017'),
            addr: 'Seoul Station (lijnen 1, 4, AREX)',
            desc: 'Een oude autobrug boven Seoul Station, omgebouwd tot verhoogd wandelpad met duizenden planten. Daarna Namdaemun, de grootste traditionele markt van het land: kleren, keukengerei, en in de eetsteegjes <em>kalguksu</em> (handgesneden noedels). Vlak en makkelijk.',
            pills: [['gratis', 'free']], ta: 'Namdaemun Market Seoul'
          },
          {
            id: 'hanbike', name: 'Fietsen langs de Han', short: 'fietsen langs de Han',
            photo: photo('20260416_%EB%9A%9D%EC%84%AC_%ED%95%9C%EA%B0%95_%EA%B3%B5%EC%9B%90_%ED%92%8D%EA%B2%BD_03.jpg', 'Fietsen langs de Han', 'Wikihyo', 'Ttukseom Hangang Park', 'CC0', '1/1b'),
            type: 'Ochtend', url: maps('Ttukseom Hangang Park'),
            addr: 'Yeouido of Ttukseom Hangang Park',
            desc: 'Huur fietsen aan de rivier en volg het vlakke fietspad langs de Han, met een picknick onderweg. In de Hangang-parken zijn verhuurpunten; de stadsfietsen (Ttareungyi) werken met een app. Leeftijd en registratie in de app vooraf nakijken. Vroeg starten: na 11:00 wordt het heet.',
            pills: [['goedkoop', 'free']], ta: 'Ttukseom Hangang Park'
          }
        ]
      },
      {
        id: 's-do-middag', kind: 'act', stop: 'seoul', day: 4,
        when: 'Donderdag 8 juli · namiddag', title: 'Namiddag in Seoul',
        options: [
          {
            id: 'seongsu', default: true, name: 'Seongsu-dong', short: 'Seongsu',
            photo: photo('Flowery_cafe_in_Seongsu-dong.jpg', 'Seongsu-dong', 'CartoonChess', '', 'CC BY-SA 4.0', 'a/a8'),
            type: 'Namiddag', url: maps('Seongsu-dong Seoul'), addr: 'metro Seongsu (lijn 2)',
            desc: 'Oude fabrieken en schoenmakerijen, nu cafés, pop-upwinkels van Koreaanse merken en conceptstores. Vooral iets voor de jongeren; wie wil rusten, gaat terug naar het hotel.',
            pills: [], ta: 'Seongsu-dong Seoul'
          },
          {
            id: 'jjimjilbang', name: 'Koreaans badhuis (jjimjilbang)', short: 'jjimjilbang',
            type: 'Namiddag · regenbestendig', url: maps('jjimjilbang Seoul'),
            addr: 'kies een badhuis dicht bij de basis',
            desc: 'Warme en koude baden (gescheiden voor mannen en vrouwen, zonder kleren), daarna samen in de gemengde zone in de pyjama van het huis: saunakamers, rustruimtes, <em>sikhye</em> (zoete rijstdrank) en gepofte eieren. Leuk na een warme ochtend of bij regen. Adressen veranderen: openingsuren vooraf nakijken.',
            pills: [['ca. ₩15.000 pp'], ['regenbestendig']], ta: 'jjimjilbang Seoul'
          },
          {
            id: 'ikseon', name: 'Ikseon-dong en Insadong', short: 'Ikseon-dong, Insadong',
            photo: photo('Ikseon-dong_%EC%9D%B5%EC%84%A0%EB%8F%99_October_1_2020_1.jpg', 'Ikseon-dong en Insadong', 'S h y numis', '', 'CC BY-SA 4.0', 'c/c6'),
            type: 'Namiddag', url: maps('Ikseon-dong Hanok Street'),
            addr: 'metro Jongno 3-ga (lijnen 1, 3, 5)',
            desc: 'Twee wijken naast elkaar. Ikseon-dong is een klein netwerk van hanok-steegjes met cafés en dessertzaakjes. Insadong heeft theehuizen, kunst- en papierwinkels en het spiraalvormige winkelcentrum Ssamziegil. Vlak, kort en dicht bij de basis.',
            pills: [['gratis', 'free']], ta: 'Ikseon-dong Seoul'
          }
        ]
      },
      {
        id: 's-do-avond', kind: 'act', stop: 'seoul', day: 4,
        when: 'Donderdag 8 juli · avond', title: 'Laatste avond in Seoul', note: 'Vrijdag vertrekken we om 06:00: niet te laat.',
        options: [
          {
            id: 'chimaek', default: true, name: 'Yeouido Hangang Park: chimaek aan de rivier', short: 'chimaek aan de Han',
            type: 'Avond', url: maps('Yeouido Hangang Park'),
            addr: 'metro Yeouinaru (lijn 5, rechtstreeks vanaf Gwanghwamun)',
            photo: photo('Typical_evening_in_Han_river_park_Seoul.jpg', 'Zomeravond in een Hangang-park', 'Ziggymaster', '', 'CC BY-SA 3.0', '6/64'),
            desc: 'Doen wat Seoulieten op een zomeravond doen: gefrituurde kip en bier (<em>chi</em>-ken + <em>maek</em>-ju) op een matje aan de Han. Kip en ramyeon koop je in de convenience stores in het park. Zonsondergang rond 19:55.',
            pills: [['goedkoop', 'free']], ta: 'Yeouido Hangang Park'
          },
          {
            id: 'noryangjin', name: 'Noryangjin-vismarkt', short: 'Noryangjin-vismarkt',
            photo: photo('Korea-Seoul-Noryangjin_Fish_Market-05.jpg', 'Noryangjin-vismarkt', 'Gaël Chardon', '', 'CC BY-SA 2.0', '5/5b'),
            type: 'Avondeten', url: maps('Noryangjin Fisheries Wholesale Market'),
            addr: 'metro Noryangjin (lijnen 1 en 9)',
            desc: 'De grote vis- en zeevruchtenmarkt van Seoul. Kies beneden je vis, krab of schelpdieren bij een kraam en laat ze boven in een van de restaurants bereiden: sashimi, gestoomd of in een pittige soep. Spannend met zes. Vraag de prijs per kilo voor je kiest.',
            pills: [['prijs vooraf afspreken']], ta: 'Noryangjin Fish Market'
          },
          {
            id: 'seoulsky', name: 'Seoul Sky in de Lotte World Tower', short: 'Seoul Sky',
            photo: photo('Lotte_World_Tower_11_%2832750045143%29.jpg', 'Seoul Sky in de Lotte World Tower', 'Jeon Han (Korea.net)', 'de glazen vloer van Seoul Sky', 'CC BY-SA 2.0', '3/32'),
            type: 'Avond · uitzicht', url: maps('Seoul Sky Lotte World Tower'),
            addr: 'metro Jamsil (lijnen 2 en 8)',
            desc: 'Het observatorium op de 117e tot 123e verdieping van de hoogste toren van Korea (555 m), met een glazen vloer. Ga net voor zonsondergang om de stad te zien aanfloepen. Betalend; tickets online iets goedkoper.',
            pills: [['betalend'], ['reserveren', 'book']], ta: 'Seoul Sky Lotte World Tower', book: 'Seoul Sky-tickets', bookWhen: 'Een week vooraf'
          }
        ]
      },

      /* ================= OKINAWA ================= */
      {
        id: 'zamami-hotel', kind: 'hotel', stop: 'okinawa',
        when: 'vr 9 tot di 13 juli · 4 nachten', title: 'Verblijf op Zamami',
        options: [
          {
            id: 'oceana', default: true, name: 'Oceana Portvillage Zamami', short: 'Oceana Portvillage',
            type: 'Hotel · 4 nachten', url: maps('Oceana Portvillage Zamami'),
            addr: '32 Aza Zamami, Zamami-son, Okinawa 901-3402', map: 'Zamami Port, Okinawa',
            photo: photo('Zamamijima.jpg', 'Haven van Zamami vanaf de heuvel', 'Si-take', 'de haven, het hotel ligt aan de pier', 'CC BY-SA 3.0', 'd/df'),
            desc: 'Klein hotel op een minuut van de pier en 10 minuten wandelen van Furuzamami Beach. Gratis fietsen, wasmachines, een terras; gasten roemen het personeel. Vraag drie kamers (ouders, jongens, meisjes); lukt dat niet, dan twee kamers met elk drie bedden. Geen keuken, wel een microgolfoven; het dorp heeft eethuisjes en kleine supermarkten.',
            pills: [['check-in 14:00–18:30'], ['check-out 10:00'], ['score 9,2 (Hotels.com)']],
            ta: 'Oceana Portvillage Zamami', book: 'Oceana Portvillage Zamami, 3 kamers (annuleerbaar)', bookWhen: 'Snel, klein eiland'
          },
          {
            id: 'yenns', name: 'Yenn’s Marina Inn Zamami (condo’s)', short: 'Yenn’s Marina Inn',
            photo: photo('Coastal_road%2C_Zamami.jpg', 'Yenn’s Marina Inn Zamami (condo’s)', 'Guillaume 1995', 'de kustweg van Zamami', 'CC BY-SA 4.0', '3/3d'),
            type: 'Condo’s met keukentje · 4 nachten', url: maps('Yenn\'s Marina Inn Zamami Condominium'),
            addr: '435 Zamami, Zamami-son, Okinawa 901-3402', map: '435 Zamami, Zamami-son, Okinawa',
            desc: 'Condo’s met kitchenette, koelkast, wasmachine en balkon, voor maximaal vier personen per condo: voor zes dus twee condo’s. Ontbijt om mee te nemen, een BBQ-plek, en volgens gasten snorkelgerief en fietsen te leen. Handig wie zelf wil koken. Ligging: volgens Expedia ca. 12 minuten wandelen van de haven, volgens Trip.com vlakbij; nakijken op de kaart.',
            pills: [['2 condo’s'], ['keukentje'], ['score 8,9 (Trip.com)']],
            ta: 'Yenn\'s Marina Inn Zamami', book: 'Yenn’s Marina Inn Zamami, 2 condo’s (annuleerbaar)', bookWhen: 'Snel, klein eiland'
          },
          {
            id: 'stmaire', name: 'St.maire ZAMAMI', short: 'St.maire Zamami',
            photo: photo('Zamami_port_waiting_area.jpg', 'St.maire ZAMAMI', 'ブルーノ・プラス', 'de haven van Zamami, vijf minuten van het hotel', 'CC BY-SA 4.0', '3/3e'),
            type: 'Klein hotel · 4 nachten', url: maps('St.maire ZAMAMI'),
            addr: 'Zamami, 5 minuten wandelen van de haven', map: 'St.maire ZAMAMI, Zamami',
            desc: 'Klein hotel met restaurant op vijf minuten wandelen van de haven; Furuzamami en Ama Beach liggen binnen 2 km. Twin-kamers van 22 m², dus drie kamers. Gasten noemen de netheid en het personeel. Check-in 15:00 tot 18:00: de boot komt om 17:10 aan, dus het hotel verwittigen.',
            pills: [['3 kamers'], ['restaurant'], ['check-out 10:00']],
            ta: 'St.maire ZAMAMI', book: 'St.maire ZAMAMI, 3 kamers (annuleerbaar)', bookWhen: 'Snel, klein eiland'
          }
        ]
      },
      {
        id: 'z-za-dag', kind: 'act', stop: 'okinawa', day: 6,
        when: 'Zaterdag 10 juli · overdag', title: 'Eerste dag op Zamami',
        options: [
          {
            id: 'furuzamami', default: true, name: 'Furuzamami Beach', short: 'Furuzamami Beach',
            type: 'De hele dag', url: maps('Furuzamami Beach'),
            addr: 'dorpsbusje of 20 minuten wandelen over de heuvel',
            photo: photo('Furuzamami_beach_Okinawa_Zamami.jpg', 'Furuzamami Beach', 'Hashi photo', '', 'CC BY 3.0', '6/6f'),
            desc: 'Het bekendste strand van de Kerama’s: fijn wit zand en koraal dat begint op een paar meter van de kant. Snorkelset, parasol en ligstoelen huur je aan het strandhuis. Ga vroeg, voor de dagjesmensen met de boot van 09:50 aankomen. Lunch aan het strandkraam of in het dorp. Bewaakt strand.',
            pills: [['strand gratis', 'free'], ['bus ¥300 pp']], ta: 'Furuzamami Beach'
          },
          {
            id: 'viewpoints', name: 'Uitkijkpunten per elektrische fiets', short: 'uitkijkpunten per e-bike',
            photo: photo('Cliffs_at_Chishi_observatory%2C_Zamami.jpg', 'Uitkijkpunten per elektrische fiets', 'Guillaume 1995', 'de kliffen bij uitkijkpunt Chishi', 'CC BY-SA 4.0', 'a/ae'),
            type: 'De hele dag', url: maps('Inazaki Observatory Zamami'),
            addr: 'fietsverhuur in het dorp',
            desc: 'Huur elektrische fietsen en rij de kustweg langs de uitkijkpunten: Chishi in het noorden, Inazaki (met ca. 120 m het hoogste van het eiland; bij helder weer zie je Kume, 50 km verder) en Unajinosachi op de westkliffen. Tussendoor zwemmen aan een rustig strandje. Heuvelachtig: elektrisch is aangeraden.',
            pills: [['fietshuur']], ta: 'Inazaki Observatory Zamami'
          },
          {
            id: 'trialdive', name: 'Proefduik (zonder brevet)', short: 'proefduik',
            photo: photo('Colorful_underwater_landscape_of_a_coral_reef.jpg', 'Proefduik (zonder brevet)', 'Jim E Maragos, U.S. Fish and Wildlife Service', 'koraalrif ter illustratie, niet bij Zamami', 'CC0', '4/46'),
            type: 'Halve dag met instructeur', url: maps('Zamami dive shop'),
            addr: 'duikscholen in het dorp',
            desc: 'Eerste keer duiken zonder brevet: korte uitleg en dan met een instructeur onder water bij het koraal, ongeveer twee uur in totaal. Duikscholen op Zamami bieden dit aan, ook in het Engels. Minimumleeftijd en medische vragenlijst bij de duikschool nakijken. Wie niet duikt, snorkelt vanaf het strand.',
            pills: [['reserveren', 'book'], ['prijs per duikschool']],
            ta: 'Zamami diving', book: 'Proefduik Zamami', bookWhen: 'Voorjaar 2027'
          }
        ]
      },
      {
        id: 'z-za-avond', kind: 'act', stop: 'okinawa', day: 6,
        when: 'Zaterdag 10 juli · vroege avond', title: 'Zonsondergang op Zamami',
        options: [
          {
            id: 'takatsuki', default: true, name: 'Wandelpad naar Takatsukiyama', short: 'Takatsukiyama bij zonsondergang',
            type: 'Vroege avond · rond 18:30', url: maps('Takatsukiyama Observatory Zamami'),
            photo: photo('Takatuki_View_in_Zamami_Island_Okinawa001.jpg', 'Uitzicht vanaf Takatsukiyama', 'Hashi photo', '', 'CC BY 3.0', '8/87'),
            desc: 'Een lus van 3 km (ongeveer 45 minuten) vanaf het toeristenkantoor aan de haven, door subtropisch bos naar twee uitkijkpunten boven het dorp, met zicht op de eilanden en het “Kerama-blauw”. Steil, maar kort.',
            pills: [['gratis', 'free']], ta: 'Takatsukiyama Observatory Zamami'
          },
          {
            id: 'marilyn', name: 'Zonsondergang aan het beeld van Marilyn', short: 'zonsondergang bij Marilyn',
            photo: photo('Marilyn_on_Zamami.jpg', 'Zonsondergang aan het beeld van Marilyn', 'Guillaume 1995', 'het beeld van Marilyn', 'CC BY-SA 4.0', '8/80'),
            type: 'Vroege avond · 10 min wandelen', url: maps('Marilyn statue Zamami'),
            desc: 'De makkelijkste zonsondergang: tien minuten langs de kustweg ten westen van de haven, naar het beeldje van Marilyn, de hond uit een bekende Japanse film over Zamami. Op de zeedijk zitten ’s avonds dorpelingen en gasten samen. Daarna meteen eten in het dorp.',
            pills: [['gratis', 'free']], ta: 'Marilyn statue Zamami'
          },
          {
            id: 'kaminohama', name: 'Uitkijkpunt Kaminohama', short: 'Kaminohama bij zonsondergang',
            photo: photo('Coast_of_Zamami_Island_in_Japan.jpg', 'Uitkijkpunt Kaminohama', 'Felix Filnkoessl', 'de westkust van Zamami', 'CC BY-SA 2.0', '3/36'),
            type: 'Vroege avond · 40 min wandelen', url: maps('Kaminohama Observatory Zamami'),
            desc: 'Een nieuw, volledig houten uitkijkplatform op de westpunt: 40 minuten wandelen van de haven of 20 vanaf Ama Beach. De zon zakt achter het onbewoonde eiland Yakabi. Afgelegen en stil; zaklamp mee voor de terugweg.',
            pills: [['gratis', 'free']], ta: 'Kaminohama Observatory Zamami'
          }
        ]
      },
      {
        id: 'z-zo', kind: 'act', stop: 'okinawa', day: 7,
        when: 'Zondag 11 juli · hele dag', title: 'Op het water, en schildpadden aan Ama',
        options: [
          {
            id: 'kayak', default: true, name: 'Kajak- en snorkeltocht naar Gahi of Agenashiku, daarna Ama Beach', short: 'kajak naar een onbewoond eiland, Ama Beach',
            type: 'Ochtend met gids, namiddag strand', url: maps('Ama Beach Zamami'),
            photo: photo('Sea_kayaking_Zamami_Okinawa.jpg', 'Zeekajak bij Zamami', 'Roger Braunstein', '', 'CC BY 2.0', '0/0e'),
            desc: 'Met een gids peddel je naar een onbewoond eilandje tussen Zamami en Aka: wit zand, geen voorzieningen, snorkelen boven het koraal. 2 tot 3 uur, vertrek meestal om 10:00 of 13:00, beginners welkom; de winkels halen je op. Kies een tocht met snorkelen inbegrepen. ’s Namiddags <strong>Ama Beach</strong>: zeeschildpadden grazen er in het zeegras, vaak op een paar meter van de zwemmers. Ga bij hoogtij. Niet aanraken.',
            pills: [['reserveren', 'book'], ['ca. ¥8.000–9.000 pp (2026)']],
            ta: 'Zamami kayak tour', book: 'Kajak- en snorkeltocht Zamami', bookWhen: 'Voorjaar 2027'
          },
          {
            id: 'boatsnorkel', name: 'Bootsnorkeltocht naar de riffen, daarna Ama Beach', short: 'bootsnorkeltocht, Ama Beach',
            photo: photo('View_of_the_ocean_from_Zamami_Island%2C_Okinawa%2C_Japan_%281%29_-_October_2015.jpg', 'Bootsnorkeltocht naar de riffen, daarna Ama Beach', 'Rickard Törnblad', 'helder water rond Zamami', 'CC BY-SA 4.0', '0/0c'),
            type: 'Ochtend met gids, namiddag strand', url: maps('Zamami Port'),
            desc: 'Met een klein bootje naar twee of drie snorkelplekken rond de Kerama’s die je vanaf het strand niet haalt, met grote koraaltuinen en vaak schildpadden. Meestal een halve dag, gerief inbegrepen. Verschillende winkels in het dorp; in het hoogseizoen vooraf boeken (vaak via WhatsApp). ’s Namiddags Ama Beach.',
            pills: [['reserveren', 'book'], ['prijs per winkel']],
            ta: 'Zamami snorkeling tour', book: 'Bootsnorkeltocht Zamami', bookWhen: 'Voorjaar 2027'
          },
          {
            id: 'sup', name: 'Stand-up paddle met gids, daarna Ama Beach', short: 'SUP-tocht, Ama Beach',
            photo: photo('View_of_the_ocean_from_Zamami_Island%2C_Okinawa%2C_Japan_%282%29_-_October_2015.jpg', 'Stand-up paddle met gids, daarna Ama Beach', 'Rickard Törnblad', 'de kust van Zamami', 'CC BY-SA 4.0', '9/91'),
            type: 'Ochtend met gids, namiddag strand', url: maps('Zamami Port'),
            desc: 'Stand-up paddle langs de kust met een gids, met een stop om te snorkelen. Rustiger dan kajakken en mooi als het water vlak is. Enkele winkels in het dorp bieden het aan; vooraf mailen of WhatsAppen en vragen naar de minimumleeftijd. ’s Namiddags Ama Beach.',
            pills: [['reserveren', 'book']],
            ta: 'Zamami SUP', book: 'SUP-tocht Zamami', bookWhen: 'Voorjaar 2027'
          }
        ]
      },
      {
        id: 'z-ma', kind: 'act', stop: 'okinawa', day: 8,
        when: 'Maandag 12 juli · hele dag', title: 'Laatste dag op de Kerama’s', note: 'Dit is ook de schuifdag als de zee onrustig is.',
        options: [
          {
            id: 'aka', default: true, name: 'Eilandhoppen: Aka, Geruma en Fukaji', short: 'Aka, Geruma, Nishibama Beach',
            type: 'Overdag · dorpsboot', url: maps('Nishibama Beach Aka'),
            photo: photo('Aka_Beach_And_Aka_Village_2010_%287788%29.JPG', 'Strand en dorp van Aka', 'TomazVajngerl', '', 'CC BY-SA 3.0', '1/1f'),
            desc: 'Het dorpsbootje (¥300 pp per rit, vier keer per dag; bv. 11:45 heen, terug 15:30 of 17:45; ter plaatse nakijken) brengt je naar Aka, nog kleiner en stiller dan Zamami. Wandel over de bruggen naar Geruma en Fukaji, met turkoois water eronder, en zwem en snorkel aan Nishibama Beach. Op Aka leven de kleine Kerama-herten.',
            pills: [['goedkoop', 'free']], ta: 'Nishibama Beach Aka'
          },
          {
            id: 'islet', name: 'Watertaxi naar een onbewoond eilandje', short: 'Robinson op een onbewoond eilandje',
            photo: photo('Kerama_Island.jpg', 'Watertaxi naar een onbewoond eilandje', 'SteFou!', 'een van de Kerama-eilanden', 'CC BY 2.0', '2/22'),
            type: 'Overdag · alleen bij kalme zee', url: maps('Agenashiku Island'),
            desc: 'Bootverhuurders op Zamami zetten je af op een onbewoond eilandje en halen je een paar uur later weer op. Geen voorzieningen: water, eten, schaduw en snorkelgerief meenemen. Wint ook de kajaktocht, kies dan een ander eilandje. Aanbod en prijs ter plaatse of vooraf navragen.',
            pills: [['reserveren', 'book'], ['alleen bij kalme zee']],
            ta: 'Zamami island boat', book: 'Watertaxi onbewoond eiland', bookWhen: 'Ter plaatse'
          },
          {
            id: 'freeday', name: 'Vrije dag in en rond het dorp', short: 'vrije dag',
            photo: photo('Parasols_at_Furuzamami.jpg', 'Vrije dag in en rond het dorp', 'Guillaume 1995', 'Furuzamami Beach', 'CC BY-SA 4.0', '3/34'),
            type: 'Niets gepland', url: maps('Zamami village'),
            desc: 'Uitslapen, strand naar keuze, ijsje in het dorp, boek lezen. Ook de buffer als de zee onrustig is of als we wegens het weer al met de boot van 17:20 terug naar Naha moeten.',
            pills: [['gratis', 'free']], ta: 'Zamami Island'
          }
        ]
      },
      {
        id: 'naha-hotel', kind: 'hotel', stop: 'okinawa',
        when: 'di 13 tot wo 14 juli · 1 nacht', title: 'Nacht in Naha', note: 'Woensdag om 07:00 naar de luchthaven voor de vlucht van 09:35.',
        options: [
          {
            id: 'mercure-naha', default: true, name: 'Mercure Okinawa Naha', short: 'Mercure Naha',
            type: 'Hotel · 1 nacht · ALL Accor', url: 'https://all.accor.com/hotel/8725/index.en.shtml',
            addr: '3-3-19 Tsubogawa, Naha 900-0025', map: '26.205548,127.679079', phone: '+81 98 855 7111',
            photo: photo('Naha_Okinawa_Japan_Monorail-01.jpg', 'Yui Rail-monorail in Naha', 'Uwe Aranas', 'de monorail, het hotel ligt aan station Tsubogawa', 'CC BY-SA 3.0', '9/94'),
            desc: 'Accor-hotel (ALL-punten) naast monorailstation Tsubogawa, 6 tot 7 minuten van de luchthaven. Drie kamers. Woensdagochtend nemen we de monorail; geen vroege taxi nodig.',
            pills: [['score 4,5 (ALL)']],
            ta: 'Mercure Okinawa Naha', book: 'Mercure Okinawa Naha, 3 kamers (annuleerbaar)', bookWhen: 'Na de vluchten'
          },
          {
            id: 'hyatt-naha', name: 'Hyatt Regency Naha', short: 'Hyatt Regency Naha',
            photo: photo('Hyatt_Regency_Naha_Okinawa.JPG', 'Hyatt Regency Naha', 'Abasaa', '', 'CC0', '1/1c'),
            type: 'Hotel · 1 nacht · World of Hyatt', url: 'https://www.hyatt.com/hyatt-regency/en-US/okarn-hyatt-regency-naha-okinawa',
            addr: '3-6-20 Makishi, Naha 900-0013', map: 'Hyatt Regency Naha Okinawa', phone: '+81 98 866 8888',
            desc: 'Hyatt-punten. In het oude centrum: Makishi-markt en de pottenbakkersstraat Tsuboya liggen om de hoek, Kokusai-dori op een paar minuten. Buitenzwembad (seizoen). Monorailstation Makishi op ca. 7 minuten wandelen, daarna ca. 16 minuten tot de luchthaven: woensdag om 06:45 vertrekken.',
            pills: [['zwembad (seizoen)'], ['check-out 11:00']],
            ta: 'Hyatt Regency Naha Okinawa', book: 'Hyatt Regency Naha, 3 kamers (annuleerbaar)', bookWhen: 'Na de vluchten'
          },
          {
            id: 'rihga', name: 'Rihga Royal Gran Okinawa', short: 'Rihga Royal Gran',
            photo: photo('Asahibashi_Station_Okinawa.jpg', 'Rihga Royal Gran Okinawa', 'Rsa', 'monorailstation Asahibashi, waar het hotel op aansluit', 'CC BY-SA 3.0', 'e/e8'),
            type: 'Hotel · 1 nacht', url: maps('Rihga Royal Gran Okinawa'),
            addr: '1-9 Asahimachi, Naha 900-0029', map: 'Rihga Royal Gran Okinawa',
            desc: 'Met een loopbrug rechtstreeks verbonden met monorailstation Asahibashi: ongeveer 10 minuten tot de luchthaven zonder buiten te komen. Naast het busstation van Naha. Ruime kamers (vanaf 35 m²) en een lobby met uitzicht op de bovenste verdieping. Kokusai-dori op 10 minuten wandelen.',
            pills: [['aan de monorail']],
            ta: 'Rihga Royal Gran Okinawa', book: 'Rihga Royal Gran Okinawa, 3 kamers (annuleerbaar)', bookWhen: 'Na de vluchten'
          }
        ]
      },
      {
        id: 'n-di-middag', kind: 'act', stop: 'okinawa', day: 9,
        when: 'Dinsdag 13 juli · namiddag', title: 'Namiddag in Naha', note: 'Reisdag: dit is de enige activiteit.',
        options: [
          {
            id: 'shuri', default: true, name: 'Makishi-markt en kasteel Shuri', short: 'Makishi-markt, kasteel Shuri',
            type: 'Namiddag · met de monorail', url: maps('Shurijo Castle'),
            addr: 'Makishi en Shuri liggen aan de monorail (Yui Rail)',
            photo: photo('Naha_Shuri_Castle50s3s4500.jpg', 'Kasteel Shuri', '663highland', 'foto van voor de brand van 2019', 'CC BY-SA 3.0', '7/75'),
            desc: 'Lunch op de Makishi-markt: beneden kies je vis en schaaldieren, boven bereidt een restaurant ze voor een vast bedrag. Daarna met de monorail naar Shuri, het koninklijk paleis van het Ryukyu-rijk. De rode hoofdhal brandde af in 2019 en is sinds 23 november 2026 weer open; we zijn er in het eerste jaar na de heropening.',
            pills: [['kasteel betalend']], ta: 'Shuri Castle'
          },
          {
            id: 'tsuboya', name: 'Tsuboya, de markt en Kokusai-dori', short: 'Tsuboya, Kokusai-dori',
            photo: photo('Naha_Tsuboya04n4272.jpg', 'Tsuboya, de markt en Kokusai-dori', '663highland', '', 'CC BY-SA 3.0', '3/3f'),
            type: 'Namiddag · te voet', url: maps('Tsuboya Yachimun Street'),
            desc: 'Lunch op de Makishi-markt, dan de rustige, gekasseide pottenbakkersstraat Tsuboya Yachimun-dori met ateliers en een klein pottenbakkersmuseum, en via de overdekte winkelstraatjes terug naar Kokusai-dori voor souvenirs en een ijsje. Alles te voet, weinig kosten.',
            pills: [['goedkoop', 'free']], ta: 'Tsuboya Yachimun Street Naha'
          },
          {
            id: 'kariyushi', name: 'DMM Kariyushi Aquarium', short: 'DMM Kariyushi Aquarium',
            photo: photo('DMM_Kariyushi_Aquarium_202106_02.jpg', 'DMM Kariyushi Aquarium', 'Kugel', '', 'CC BY-SA 4.0', 'a/a5'),
            type: 'Namiddag · regenbestendig', url: 'https://en.kariyushi-aquarium.com/',
            addr: '3-35 Toyosaki, Tomigusuku · ca. 20 min met de taxi', map: 'DMM Kariyushi Aquarium',
            desc: 'Modern, compact aquarium (2020) in het winkelcentrum iias Okinawa Toyosaki, met projecties, een groot zeewaterbassin en dieren die je van dichtbij ziet. Ideaal bij regen; reken op 1,5 tot 2,5 uur. Ernaast ligt een stadsstrand. Twee taxi’s, of monorail tot Akamine en de bus.',
            pills: [['betalend'], ['open 9:00–20:00']], ta: 'DMM Kariyushi Aquarium'
          },
          {
            id: 'naminoue', name: 'Naminoue-strand en -schrijn', short: 'Naminoue',
            photo: photo('111204_Naminoue_Beach_and_Naminoue-gu_Naha_Okinawa_pref_Japan03s3.jpg', 'Naminoue-strand en -schrijn', '663highland', '', 'CC BY-SA 3.0', '1/19'),
            type: 'Namiddag', url: maps('Naminoue Beach'),
            desc: 'Het stadsstrand van Naha, onder een rots met het Naminoue-schrijn erbovenop. Zwemmen, dan het schrijn en de kleine Chinese tuin Fukushuen op de terugweg. Rustig en goedkoop, maar geen Zamami-water.',
            pills: [['goedkoop', 'free']], ta: 'Naminoue Shrine'
          }
        ]
      },

      /* ================= SINGAPORE ================= */
      {
        id: 'singapore-hotel', kind: 'hotel', stop: 'singapore',
        when: 'wo 14 tot za 17 juli · 3 nachten', title: 'Verblijf in Singapore', note: 'Serviced apartments mogen in Singapore pas vanaf 6 nachten: het wordt een hotel. Late check-out vragen op 17/7.',
        options: [
          {
            id: 'mercure-bugis', default: true, name: 'Mercure Singapore Bugis', short: 'Mercure Bugis',
            type: 'Hotel · 3 nachten · ALL Accor', url: 'https://all.accor.com/hotel/A0D7/index.en.shtml',
            addr: '122 Middle Road, Singapore 188973', map: '1.299523,103.853104',
            photo: photo('Hotel_Mercure%2C_Middle_Road%2C_Singapur%2C_2023-08-16%2C_DD_04.jpg', 'Mercure Singapore Bugis', 'Diego Delso', '', 'CC BY-SA 4.0', 'f/fb'),
            desc: 'Viersterrenhotel van Accor (ALL-punten) met buitenzwembad, op 5 tot 10 minuten van de MRT-stations Bugis en Bencoolen. Drie tweepersoonskamers op dezelfde verdieping; connecting rooms vragen waar het kan. Kampong Glam en Little India op wandelafstand.',
            pills: [['check-out 12:00'], ['late check-out tot 18:00 vragen', 'book'], ['vanaf ca. $138/nacht voor 2 (Expedia, nov. 2026)']],
            ta: 'Mercure Singapore Bugis', book: 'Mercure Singapore Bugis, 3 kamers + late check-out', bookWhen: 'Na de vluchten'
          },
          {
            id: 'grand-hyatt', name: 'Grand Hyatt Singapore', short: 'Grand Hyatt (Orchard)',
            photo: photo('Grand_Hyatt_Singapore_4.JPG', 'Grand Hyatt Singapore', 'Terence Ong', 'ingang van het hotel', 'CC BY-SA 3.0', '4/42'),
            type: 'Hotel · 3 nachten · World of Hyatt', url: 'https://www.hyatt.com/grand-hyatt/en-US/sinrs-grand-hyatt-singapore',
            addr: '10 Scotts Road, Orchard', map: 'Grand Hyatt Singapore, 10 Scotts Road',
            desc: 'Hyatt-punten. Vijfsterrenhotel aan Orchard Road met tuinen, twee buitenzwembaden en connecting rooms die volgens gezinnen goed werken. MRT Orchard op een paar minuten wandelen. Duurder dan Bugis en verder van Kampong Glam en Little India; dichter bij de Botanic Gardens.',
            pills: [['connecting rooms'], ['2 zwembaden']],
            ta: 'Grand Hyatt Singapore', book: 'Grand Hyatt Singapore, 3 kamers (connecting) + late check-out', bookWhen: 'Na de vluchten'
          },
          {
            id: 'rasa-sentosa', name: 'Shangri-La Rasa Sentosa', short: 'Shangri-La Rasa Sentosa',
            photo: photo('Shangri-La_Rasa_Sentosa.jpg', 'Shangri-La Rasa Sentosa', 'RyuMinjoo', '', 'CC BY-SA 4.0', 'f/f3'),
            type: 'Strandresort · 3 nachten', url: 'https://www.shangri-la.com/singapore/rasasentosaresort/',
            addr: 'Siloso Beach, Sentosa', map: 'Shangri-La Rasa Sentosa',
            desc: 'Strandresort aan Siloso Beach op Sentosa, met twee buitenzwembaden en familiekamers. Elke dag strand en zwembad; Universal Studios en de kabelbaan dichtbij. Nadeel: 30 tot 40 minuten naar het centrum (Sentosa Express en MRT), en duur: aanbiedingen in 2026 vanaf ca. USD 330 tot 375 per kamer per nacht.',
            pills: [['aan het strand'], ['familiekamers']],
            ta: 'Shangri-La Rasa Sentosa', book: 'Shangri-La Rasa Sentosa, kamers voor 6 + late check-out', bookWhen: 'Na de vluchten'
          }
        ]
      },
      {
        id: 'g-wo-avond', kind: 'act', stop: 'singapore', day: 10,
        when: 'Woensdag 14 juli · avond', title: 'Eerste avond in Singapore', note: 'Reisdag: dit is de enige activiteit.',
        options: [
          {
            id: 'supertrees', default: true, name: 'Gardens by the Bay: Supertree Grove en Garden Rhapsody', short: 'Supertrees',
            type: 'Avond · vanaf 18:30', url: maps('Supertree Grove Gardens by the Bay'),
            addr: 'MRT Bugis → Bayfront (Downtown Line, 2 haltes)',
            photo: photo('2016-04-03_Supertree_Grove%2C_Gardens_by_the_Bay_15.jpg', 'Supertree Grove', 'Maksym Kozlenko', '', 'CC BY-SA 4.0', '3/38'),
            desc: 'De buitentuinen zijn gratis. Om 19:45 en 20:45 doen de Supertrees een licht- en muziekshow van een kwartier: ga op de grond liggen onder de bomen. Eten in het hawker centre <strong>Satay by the Bay</strong> aan de rand van de tuin.',
            pills: [['gratis', 'free']], ta: 'Supertree Grove Singapore'
          },
          {
            id: 'nightsafari', name: 'Night Safari', short: 'Night Safari',
            photo: photo('Night_Safari%2C_Singapore_%2832844106997%29.jpg', 'Night Safari', 'pelican', 'flamingo’s in de Night Safari', 'CC BY-SA 2.0', '3/3c'),
            type: 'Avond · dierentuin in het donker', url: 'https://www.mandai.com/en/night-safari.html',
            addr: 'Mandai · MRT tot Khatib en de Mandai-shuttle, of twee Grabs (ca. 30 min)', map: 'Night Safari Singapore',
            desc: 'De eerste nachtelijke dierentuin ter wereld: met een stil treintje en over wandelpaden zie je tijgers, olifanten en vliegende eekhoorns in het donker. Open vanaf 18:30 (officiële site), tickets met tijdslot vooraf. Na een vlucht een stevige avond; terug met twee Grabs.',
            pills: [['betalend'], ['reserveren', 'book']],
            ta: 'Night Safari Singapore', book: 'Night Safari-tickets', bookWhen: 'Een week vooraf'
          },
          {
            id: 'bumboat', name: 'Rondvaart op de Singapore River', short: 'rondvaart op de rivier',
            photo: photo('Bumboats_in_Clarke_Quay_20130210a.jpg', 'Rondvaart op de Singapore River', '玄史生', '', 'CC BY-SA 3.0', 'c/ca'),
            type: 'Avond', url: maps('Clarke Quay Singapore'),
            addr: 'opstappen aan Clarke Quay of Merlion Park',
            desc: 'Een rondvaart met een houten bumboat over de Singapore River, langs Clarke Quay en de oude pakhuizen naar Marina Bay en de Merlion, ongeveer 40 minuten. Daarna eten aan Boat Quay of in een hawker centre.',
            pills: [['betalend']], ta: 'Singapore River Cruise'
          }
        ]
      },
      {
        id: 'g-do-ochtend', kind: 'act', stop: 'singapore', day: 11,
        when: 'Donderdag 15 juli · ochtend', title: 'Ochtend in Singapore', note: 'Namiddag: zwembad tijdens de hitte en de bui.',
        options: [
          {
            id: 'ubin', default: true, name: 'Pulau Ubin op de fiets', short: 'Pulau Ubin',
            type: 'Ochtend · vertrek 07:30', url: 'https://www.nparks.gov.sg/pulau-ubin',
            addr: 'MRT naar Tanah Merah, bus 2 naar Changi Village, ca. 1 uur', map: 'Pulau Ubin',
            photo: photo('Singapore_Pulau_Ubin_Chek_Jawa_34.jpg', 'Chek Jawa op Pulau Ubin', 'Zairon', '', 'CC BY-SA 4.0', '1/1a'),
            desc: 'Een eiland van 3 bij 3 km met een laatste <em>kampung</em> (dorp), mangroven en zandwegen. Ontbijt in het Changi Village Hawker Centre, dan de <em>bumboat</em> (vertrekt zodra er 12 mensen zijn). Huur fietsen bij de steiger en fiets naar <strong>Chek Jawa</strong>, een plankenpad door de mangroven. Terug rond 13:00.',
            pills: [['boot S$4 pp enkel, cash'], ['fiets S$8–15 per dag'], ['geen geldautomaat']], ta: 'Pulau Ubin'
          },
          {
            id: 'treetop', name: 'MacRitchie TreeTop Walk', short: 'TreeTop Walk',
            photo: photo('Finally_the_sun_sets_at_Macritchie_Reservoir_%288130083043%29.jpg', 'MacRitchie TreeTop Walk', 'Erwin Soo', 'MacRitchie Reservoir, start van de wandeling', 'CC BY 2.0', '2/26'),
            type: 'Ochtend · 3 tot 4 uur wandelen', url: maps('MacRitchie Reservoir Park'),
            addr: 'MacRitchie Reservoir Park',
            desc: 'Een hangbrug van 250 m tussen de boomkruinen van het regenwoud, met kans op makaken, varanen en neushoornvogels. De lus vanaf MacRitchie Reservoir is ongeveer 7 km. Gratis. Gesloten op maandag, dus donderdag kan. Vroeg starten en veel water mee.',
            pills: [['gratis', 'free'], ['ma gesloten']], ta: 'MacRitchie TreeTop Walk'
          },
          {
            id: 'uss', name: 'Universal Studios Singapore', short: 'Universal Studios',
            photo: photo('Universal_Studios_lake_%286952709373%29.jpg', 'Universal Studios Singapore', 'Ivan Bandura', '', 'CC BY 2.0', '4/47'),
            type: 'Hele dag · pretpark', url: maps('Universal Studios Singapore'),
            addr: 'Sentosa · MRT HarbourFront en Sentosa Express',
            desc: 'Het pretpark op Sentosa: een hele dag attracties, van achtbanen tot themazones. Dan valt de zwembadpauze weg. Duur voor zes; tickets online vooraf en de actuele prijs nakijken.',
            pills: [['betalend'], ['reserveren', 'book']],
            ta: 'Universal Studios Singapore', book: 'Universal Studios Singapore-tickets', bookWhen: 'Een week vooraf'
          }
        ]
      },
      {
        id: 'g-do-avond', kind: 'act', stop: 'singapore', day: 11,
        when: 'Donderdag 15 juli · avond', title: 'Avond in Singapore',
        options: [
          {
            id: 'kampongglam', default: true, name: 'Kampong Glam', short: 'Kampong Glam',
            type: 'Avond · 10 min wandelen van Bugis', url: maps('Kampong Glam Singapore'),
            photo: photo('Masjid_Sultan_and_Bussorah_Street%2C_Singapore%2C_in_the_evening_-_20140418.jpg', 'Sultan-moskee en Bussorah Street', 'Nicolas Lannuzel', '', 'CC BY-SA 2.0', '9/91'),
            desc: 'De Maleis-Arabische wijk rond de gouden koepel van de Sultan-moskee, met Haji Lane (muurschilderingen, kleine winkels) en Arab Street. Eten bij <strong>Zam Zam</strong> tegenover de moskee: <em>murtabak</em> (gevulde pannenkoek), al sinds 1908, goedkoop.',
            pills: [['goedkoop', 'free']], ta: 'Kampong Glam Singapore'
          },
          {
            id: 'littleindia', name: 'Little India en Tekka Centre', short: 'Little India',
            photo: photo('Colourful_Apartments.Singapore._%288069702155%29.jpg', 'Little India en Tekka Centre', 'Bernard Spragg', 'kleurrijke huizen in Little India', 'CC0', '1/15'),
            type: 'Avond', url: maps('Tekka Centre Singapore'),
            addr: 'MRT Little India',
            desc: 'Kleurrijke shophouses, bloemenkransen en tempels, zoals de Sri Veeramakaliamman. Eten in het Tekka Centre (hawker centre): biryani, dosa, <em>teh tarik</em>. Wie wil, kijkt nog rond in Mustafa, een enorm warenhuis waar alles te koop is.',
            pills: [['goedkoop', 'free']], ta: 'Little India Singapore'
          },
          {
            id: 'skypark', name: 'SkyPark van Marina Bay Sands bij zonsondergang', short: 'SkyPark Marina Bay Sands',
            photo: photo('Singapore_%282026%29_-_595.jpg', 'SkyPark van Marina Bay Sands bij zonsondergang', 'Another Believer', 'uitzicht vanaf het dak van Marina Bay Sands', 'CC BY-SA 4.0', 'd/dd'),
            type: 'Avond · uitzicht', url: maps('Marina Bay Sands SkyPark Observation Deck'),
            addr: 'MRT Bayfront',
            desc: 'Het observatiedek boven op Marina Bay Sands, 56 verdiepingen hoog, met zicht op de baai, de Supertrees en de zee vol schepen. Ga voor zonsondergang (rond 19:15). Betalend; het bekende zwembad is alleen voor hotelgasten.',
            pills: [['betalend'], ['reserveren', 'book']],
            ta: 'Marina Bay Sands SkyPark Observation Deck', book: 'SkyPark-tickets', bookWhen: 'Een week vooraf'
          }
        ]
      },
      {
        id: 'g-vr-ochtend', kind: 'act', stop: 'singapore', day: 12,
        when: 'Vrijdag 16 juli · ochtend', title: 'Ochtend in Singapore',
        options: [
          {
            id: 'ridges', default: true, name: 'Southern Ridges en Henderson Waves', short: 'Southern Ridges',
            type: 'Ochtend · 08:00', url: maps('Henderson Waves'),
            addr: 'start aan HortPark (MRT Labrador Park of Haw Par Villa)',
            photo: photo('Henderson_Waves_augusti_2023.jpg', 'Henderson Waves', 'Johan Jönsson', '', 'CC BY-SA 4.0', '1/14'),
            desc: 'Een wandeling van 2 tot 3 uur over loopbruggen in de boomtoppen (Forest Walk) naar Henderson Waves, de golvende houten brug op 36 m hoogte, en verder naar Mount Faber. Gratis en grotendeels in de schaduw.',
            pills: [['gratis', 'free']], ta: 'Henderson Waves Singapore'
          },
          {
            id: 'sentosa-beach', name: 'Stranden van Sentosa', short: 'stranden van Sentosa',
            photo: photo('Palawan_Beach_Sentosa_230504_%282%29.jpg', 'Stranden van Sentosa', 'Nkon21', '', 'CC BY-SA 4.0', '0/01'),
            type: 'Ochtend', url: maps('Palawan Beach Sentosa'),
            addr: 'MRT HarbourFront, dan Sentosa Express',
            desc: 'Vroeg naar Sentosa: zwemmen aan Palawan Beach en over de hangbrug naar het eilandje dat zich “het zuidelijkste punt van continentaal Azië” noemt. Strand gratis; kleine toegangsprijs voor de Sentosa Express.',
            pills: [['strand gratis', 'free']], ta: 'Palawan Beach Sentosa'
          },
          {
            id: 'fortcanning', name: 'Fort Canning Park en National Museum', short: 'Fort Canning, National Museum',
            photo: photo('Fort_Canning_Hill_park_looking_towards_Registry_of_Marriages_and_Archeological_Dig_and_Exhibition_Area_-_2022-05-27.jpg', 'Fort Canning Park en National Museum', 'Wzhkevin', '', 'CC BY-SA 4.0', 'b/b2'),
            type: 'Ochtend · deels binnen', url: maps('Fort Canning Park'),
            addr: 'MRT Fort Canning of Bras Basah, dicht bij Bugis',
            desc: 'Het heuvelpark boven de stad, met de bekende wenteltrap-tunnel (Tree Tunnel) voor foto’s, en daaronder het National Museum of Singapore over de geschiedenis van de stad. Dicht bij het hotel; het museum is een goede plek bij een bui.',
            pills: [['park gratis, museum betalend']], ta: 'National Museum of Singapore'
          }
        ]
      },
      {
        id: 'g-vr-middag', kind: 'act', stop: 'singapore', day: 12,
        when: 'Vrijdag 16 juli · lunch en namiddag', title: 'Namiddag in Singapore',
        options: [
          {
            id: 'tiongbahru', default: true, name: 'Tiong Bahru Market en Chinatown', short: 'Tiong Bahru, Chinatown',
            type: 'Lunch en namiddag', url: maps('Tiong Bahru Market'),
            photo: photo('Tiong_Bahru_Market_and_Food_Centre.JPG', 'Tiong Bahru Market', 'Terence Ong', '', 'CC BY-SA 3.0', '9/9d'),
            desc: 'Lunch in het hawker centre van Tiong Bahru, in een wijk met art-deco-flats uit de jaren 1930: <em>chwee kueh</em>, <em>char kway teow</em>, <em>lor mee</em>; reken op S$5 tot 8 per gerecht. Dan Chinatown: de Buddha Tooth Relic Temple (gratis, schouders en knieën bedekt) en de Sri Mariamman, de oudste hindoetempel van de stad. Bij een bui: terug naar het hotel.',
            pills: [['goedkoop', 'free']], ta: 'Tiong Bahru Market'
          },
          {
            id: 'domes', name: 'Cloud Forest en Flower Dome', short: 'Cloud Forest en Flower Dome',
            photo: photo('Cloud_Forest_-_Gardens_by_the_Bay_-_at_night_seen_from_the_sky_observation_deck_of_Marina_Bay_Sands_Singapore.jpg', 'Cloud Forest en Flower Dome', 'Basile Morin', 'de serres bij nacht, vanaf Marina Bay Sands', 'CC BY-SA 4.0', 'c/c7'),
            type: 'Namiddag · binnen, koel', url: maps('Cloud Forest Gardens by the Bay'),
            addr: 'MRT Bayfront',
            desc: 'De twee serres van Gardens by the Bay: een overdekte nevelberg met een binnenwaterval van meer dan 30 m (Cloud Forest) en een koepel vol bloemen. Koel op de heetste uren. Duur voor zes, maar een van de bekendste plekken van de stad. Lunch vooraf in een hawker centre.',
            pills: [['betalend'], ['reserveren', 'book']],
            ta: 'Cloud Forest Gardens by the Bay', book: 'Cloud Forest en Flower Dome-tickets', bookWhen: 'Een week vooraf'
          },
          {
            id: 'artscience', name: 'ArtScience Museum', short: 'ArtScience Museum',
            photo: photo('Marina_Bay_Sands_Hotel_3_%2831345110894%29.jpg', 'ArtScience Museum', 'Tony Hisgett', 'het ArtScience Museum (links) naast Marina Bay Sands', 'CC BY 2.0', '3/33'),
            type: 'Namiddag · binnen', url: maps('ArtScience Museum Singapore'),
            addr: 'MRT Bayfront',
            desc: 'Het lotusvormige museum aan Marina Bay. De interactieve teamLab-zaal Future World draait er al jaren (tekeningen die tot leven komen, lichtzalen); kijk na wat er in juli 2027 loopt. Airco en regenbestendig.',
            pills: [['betalend']], ta: 'ArtScience Museum Singapore'
          }
        ]
      },
      {
        id: 'g-vr-avond', kind: 'act', stop: 'singapore', day: 12,
        when: 'Vrijdag 16 juli · avond', title: 'Laatste avond in Singapore',
        options: [
          {
            id: 'spectra', default: true, name: 'Lau Pa Sat en de Spectra-show', short: 'Lau Pa Sat, Spectra',
            type: 'Avond', url: maps('Event Plaza Marina Bay Sands'),
            photo: photo('Singapore_%28SG%29%2C_Marina_Bay%2C_Night_View_--_2019_--_4697.jpg', 'Marina Bay bij nacht', 'Diego Delso', '', 'CC BY-SA 4.0', '9/92'),
            desc: 'Eten in <strong>Lau Pa Sat</strong>: vanaf 19:00 gaat de straat ernaast dicht en komen er satégrills. Wandel daarna langs de Merlion en over de Helix Bridge naar het Event Plaza voor <strong>Spectra</strong>, een gratis licht- en watershow van 15 minuten (20:00 en 21:00, op vrijdag ook 22:00).',
            pills: [['show gratis', 'free']], ta: 'Lau Pa Sat Singapore'
          },
          {
            id: 'newton', name: 'Newton Food Centre en Orchard Road', short: 'Newton Food Centre',
            photo: photo('Newton_Food_Centre_06-08-2025%285%29.jpg', 'Newton Food Centre en Orchard Road', 'LN9267', '', 'CC BY-SA 4.0', 'a/a7'),
            type: 'Avond', url: maps('Newton Food Centre'),
            addr: 'MRT Newton',
            desc: 'Een bekend hawker centre met sateh, gegrilde pijlinktvis en chilikrab (die laatste is niet goedkoop: prijs vooraf vragen). Daarna Orchard Road bij nacht, met de grote winkelcentra en verlichte gevels.',
            pills: [['goedkoop tot middelduur']], ta: 'Newton Food Centre'
          },
          {
            id: 'wingsoftime', name: 'Wings of Time op Sentosa', short: 'Wings of Time',
            photo: photo('Siloso_Beach%2C_Sentosa.JPG', 'Wings of Time op Sentosa', 'Grayswoodsurrey', 'Siloso Beach, waar de show plaatsvindt', 'CC BY-SA 4.0', '5/55'),
            type: 'Avond · show', url: maps('Wings of Time Sentosa'),
            addr: 'Siloso Beach, Sentosa',
            desc: 'Een nachtelijke show met water, vuur, lasers en vuurwerk op het strand van Siloso, ongeveer 20 minuten. Vaste aanvangsuren; tickets vooraf. Eten op Sentosa of in VivoCity op de terugweg.',
            pills: [['betalend (vanaf ca. S$15)'], ['reserveren', 'book']],
            ta: 'Wings of Time Sentosa', book: 'Wings of Time-tickets', bookWhen: 'Een week vooraf'
          }
        ]
      },
      {
        id: 'g-za-ochtend', kind: 'act', stop: 'singapore', day: 13,
        when: 'Zaterdag 17 juli · ochtend', title: 'Laatste ochtend', note: 'Reisdag: dit is de enige activiteit; de nachtvlucht vertrekt om 22:45.',
        options: [
          {
            id: 'botanic', default: true, name: 'Singapore Botanic Gardens', short: 'Botanic Gardens',
            type: 'Ochtend', url: maps('Singapore Botanic Gardens'),
            addr: 'MRT Botanic Gardens (Downtown Line, rechtstreeks vanaf Bencoolen)',
            photo: photo('Waterfall_in_the_Singapore_Botanic_Gardens.jpg', 'Waterval in de Botanic Gardens', 'Maksym Kozlenko', '', 'CC BY-SA 4.0', 'b/bb'),
            desc: 'Werelderfgoed en gratis: regenwoud midden in de stad, een zwanenmeer, en als enige betalende onderdeel de National Orchid Garden. Lunch in het Adam Road Food Centre aan de ingang van de tuin (bekend om de <em>nasi lemak</em>).',
            pills: [['tuin gratis', 'free'], ['orchideeëntuin ca. S$15']], ta: 'Singapore Botanic Gardens'
          },
          {
            id: 'eastcoast', name: 'Fietsen in East Coast Park', short: 'East Coast Park',
            photo: photo('%28SGP-Singapore%29_East_Coast_Park_Zone_B_2026-01-25.jpg', 'Fietsen in East Coast Park', 'S5A-0043', '', 'CC BY 4.0', '8/8b'),
            type: 'Ochtend', url: maps('East Coast Park'),
            desc: 'Fietsen huren en langs de zee rijden in het lange kustpark, met de schepen op de rede. Lunch in East Coast Lagoon Food Village (sateh, BBQ-vis). Ligt richting de luchthaven.',
            pills: [['goedkoop', 'free']], ta: 'East Coast Park Singapore'
          },
          {
            id: 'hawparvilla', name: 'Haw Par Villa', short: 'Haw Par Villa',
            photo: photo('A_walk_in_Haw_Par_Villa_Singapore_%282025%29_-_img_15.jpg', 'Haw Par Villa', 'Chainwit.', '', 'CC BY 4.0', 'e/e3'),
            type: 'Ochtend', url: maps('Haw Par Villa'),
            addr: 'MRT Haw Par Villa (Circle Line)',
            desc: 'Een vreemd en kleurrijk park uit de jaren 1930, gebouwd door de broers achter Tiger Balm, met meer dan duizend beelden uit Chinese mythen en legendes. Gratis. Het Hell’s Museum (over het hiernamaals) is betalend en niets voor gevoelige kijkers.',
            pills: [['gratis', 'free']], ta: 'Haw Par Villa Singapore'
          }
        ]
      }
    ]
  };
})();
