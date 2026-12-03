import type { Locale } from '@/i18n/routing';

export const walks = [
  ['stephen-monument', 'alley-of-classics', 'triumphal-arch', 'nativity-cathedral'],
  ['national-art-museum', 'national-history-museum', 'ethnography-museum'],
  ['water-tower', 'cascades-staircase', 'valea-morilor'],
] as const;

type IndexGuide = {
  heading: string;
  walks: readonly [readonly [string, string], readonly [string, string], readonly [string, string]];
  faq: readonly (readonly [string, string])[];
};

export const indexGuide: Record<Locale, IndexGuide> = {
  zh: {
    heading: '从中央公园出发的三条路线',
    walks: [
      ['初到市中心：纪念碑与座堂', '在大道转角的史蒂芬大帝纪念碑集合，进园看作家半身像，再从标示的人行横道过大道。穿过凯旋门后，沿钟楼方向走到主诞大教堂。'],
      ['雨天：沿博物馆街走', '沿1989年8月31日街从门牌115号的国家艺术博物馆走到121A号的国家历史博物馆。想看民俗服饰和自然史展品，再转去米哈伊尔·科格尔尼恰努街82号。'],
      ['去湖边：水塔与瀑布阶梯', '先看老水塔，再从瀑布阶梯下到磨坊谷湖。带婴儿车或想避开长阶梯时，直接把湖岸步道设为目的地，改走湖边入口。'],
    ],
    faq: [
      ['第一次来，只有一小时怎么走？', '选市中心线。先看纪念碑和作家半身像，再过大道看凯旋门和座堂。想进馆的话，把博物馆留到另一段行程。'],
      ['导航时，两座公园怎么区分？', '找中央公园入口，用 Grădina Publică Ștefan cel Mare și Sfânt。去凯旋门、钟楼与座堂一侧时，用 Scuarul Catedralei。'],
      ['想看老城区，周一怎么安排？', '国家历史博物馆周一闭馆。把这天留给公园、凯旋门和建筑外观，另择一天逛馆。历史博物馆售票窗口早于闭馆时间停止售票。'],
      ['推婴儿车去湖边，怎么避开长阶梯？', '在地图上直接选磨坊谷湖（Valea Morilor）的湖岸入口，不经瀑布阶梯。到湖边后沿岸走，回程也从湖岸出口上街。'],
      ['离市中心较远的景点怎么规划？', '去植物园或玫瑰谷时，打开各自详情页的公交路线，再看下车点到入口的步行段。返程也以你准备离开的入口为起点。'],
    ],
  },
  en: {
    heading: 'Three routes from Central Park',
    walks: [
      ['First time downtown: monument and cathedral', 'Meet at the Stephen the Great Monument on the boulevard corner. See the writers’ busts inside the garden, then use a marked crossing. Walk through the Triumphal Arch and follow the bell tower towards the Nativity Cathedral.'],
      ['Rainy day: the museum streets', 'Follow 31 August 1989 Street from the National Art Museum at 115 to the National History Museum at 121A. For traditional clothing and natural history displays, continue to 82 Mihail Kogălniceanu Street.'],
      ['Lakeside outing: water tower and cascade steps', 'Start at the old water tower, then follow the Cascade Staircase down to Valea Morilor Lake. With a pushchair or to avoid the long staircase, set the lakeside path as your destination and approach from a lakeside entrance.'],
    ],
    faq: [
      ['What should I see if I have one hour in the centre?', 'Take the downtown route. See the monument and writers’ busts, then cross the boulevard for the arch and cathedral. Save museum interiors for another outing.'],
      ['How do I tell the two parks apart on the map?', 'Search for Grădina Publică Ștefan cel Mare și Sfânt for Central Park. Search for Scuarul Catedralei for the side with the arch, bell tower and cathedral.'],
      ['What can I visit in the historic centre on a Monday?', 'The National History Museum closes on Mondays. Use that day for the park, the arch and architectural exteriors, and save museum visits for another day. The history museum’s ticket office closes before the galleries.'],
      ['How do I reach the lake with a pushchair and avoid the long staircase?', 'Set your map to a lakeside entrance at Valea Morilor and skip the Cascade Staircase. Follow the shore and return to street level from a lakeside exit.'],
      ['How should I plan a trip farther from the centre?', 'For the botanical garden or Valley of Roses, open the transit route in the individual guide and look at the walk from the stop to the entrance. Plan your return from the entrance you intend to leave through.'],
    ],
  },
  ro: {
    heading: 'Trei trasee din Grădina Publică',
    walks: [
      ['Prima vizită în centru: monumentul și catedrala', 'Întâlnește-te la monumentul lui Ștefan cel Mare, la colțul bulevardului. Vezi busturile scriitorilor în grădină, apoi traversează pe la o trecere marcată. Treci pe sub Arcul de Triumf și mergi spre clopotniță și Catedrala Nașterea Domnului.'],
      ['Pe ploaie: străzile muzeelor', 'Urmează strada 31 August 1989 de la Muzeul Național de Artă, la nr. 115, până la Muzeul Național de Istorie, la nr. 121A. Pentru port popular și colecții de istorie naturală, continuă pe strada Mihail Kogălniceanu până la nr. 82.'],
      ['Spre lac: turnul de apă și scara cascadelor', 'Începe la vechiul turn de apă, apoi coboară pe Scara Cascadelor până la lacul Valea Morilor. Cu un cărucior sau pentru a evita scara lungă, setează aleea de pe mal ca destinație și alege un acces de lângă lac.'],
    ],
    faq: [
      ['Ce pot vedea dacă am o singură oră în centru?', 'Alege traseul central. Vezi monumentul și busturile scriitorilor, apoi traversează bulevardul spre arc și catedrală. Păstrează muzeele pentru altă ieșire.'],
      ['Cum deosebesc cele două parcuri pe hartă?', 'Caută Grădina Publică Ștefan cel Mare și Sfânt pentru parcul central. Caută Scuarul Catedralei pentru zona cu arcul, clopotnița și catedrala.'],
      ['Ce pot vizita lunea în centrul istoric?', 'Muzeul Național de Istorie este închis lunea. Vizitează parcul, arcul și fațadele în acea zi și rezervă muzeele pentru altă zi. Casa de bilete a muzeului de istorie se închide înaintea sălilor.'],
      ['Cum ajung la lac cu un cărucior, evitând scara lungă?', 'Alege pe hartă un acces de pe malul lacului Valea Morilor și ocolește Scara Cascadelor. Urmează malul și revino la stradă printr-o ieșire de lângă lac.'],
      ['Cum planific o vizită mai departe de centru?', 'Pentru Grădina Botanică sau Valea Trandafirilor, deschide traseul cu transportul public din ghidul locului și verifică drumul de la stație la intrare. Planifică întoarcerea de la ieșirea pe care vrei s-o folosești.'],
    ],
  },
  es: {
    heading: 'Tres rutas desde el parque central',
    walks: [
      ['Primera visita al centro: monumento y catedral', 'Queda junto al monumento a Ștefan cel Mare, en la esquina del bulevar. Ve los bustos de escritores dentro del jardín y cruza por un paso señalizado. Atraviesa el Arco de Triunfo y avanza hacia el campanario y la Catedral de la Natividad.'],
      ['Día de lluvia: las calles de los museos', 'Sigue la calle 31 August 1989 desde el Museo Nacional de Arte, en el 115, hasta el Museo Nacional de Historia, en el 121A. Para ver trajes tradicionales y colecciones de historia natural, sigue hasta el 82 de la calle Mihail Kogălniceanu.'],
      ['Paseo junto al lago: torre de agua y escalinata', 'Empieza en la antigua torre de agua y baja por la Escalinata de las Cascadas hacia el lago Valea Morilor. Si llevas un cochecito o quieres evitar la escalinata, marca el paseo del lago como destino y entra por un acceso junto a la orilla.'],
    ],
    faq: [
      ['¿Qué puedo ver si solo tengo una hora en el centro?', 'Elige la ruta del centro. Ve el monumento y los bustos de escritores, cruza el bulevar y visita el arco y la catedral. Deja los museos para otra salida.'],
      ['¿Cómo distingo los dos parques en el mapa?', 'Busca Grădina Publică Ștefan cel Mare și Sfânt para el parque central. Busca Scuarul Catedralei para la zona del arco, el campanario y la catedral.'],
      ['¿Qué puedo visitar un lunes en el centro histórico?', 'El Museo Nacional de Historia cierra los lunes. Dedica ese día al parque, el arco y las fachadas, y reserva los museos para otro día. La taquilla del museo de historia cierra antes que las salas.'],
      ['¿Cómo llego al lago con un cochecito evitando la escalinata?', 'Marca en el mapa un acceso junto al lago Valea Morilor y evita la Escalinata de las Cascadas. Sigue la orilla y vuelve a la calle por una salida junto al lago.'],
      ['¿Cómo organizo una visita más lejos del centro?', 'Para el jardín botánico o el Valle de las Rosas, abre la ruta en transporte público en la guía del lugar y mira el tramo a pie desde la parada hasta la entrada. Planifica la vuelta desde la salida que vayas a usar.'],
    ],
  },
};
