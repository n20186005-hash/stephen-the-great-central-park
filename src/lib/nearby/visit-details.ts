import type { Locale } from '@/i18n/routing';

type VisitDetails = {
  address: string;
  hoursUrl: string;
  ticketsUrl: string;
  copy: Record<Locale, { hours: string; tickets: string }>;
};

export const visitDetails: Partial<Record<string, VisitDetails>> = {
  'national-history-museum': {
    address: 'Strada 31 August 1989, 121A',
    hoursUrl: 'https://www.nationalmuseum.md/en/programme/',
    ticketsUrl: 'https://www.nationalmuseum.md/en/programme/',
    copy: {
      zh: { hours: '周二至周日开放，4月至10月 10:00–18:00，11月至次年3月 10:00–17:00。售票窗口分别于 17:20 和 16:20 关闭。节日安排见馆方公告。', tickets: '成人 50 列伊，大学生及退休人员 20 列伊，中小学生 10 列伊。每月最后一个周四免票。' },
      en: { hours: 'Tuesday to Sunday, 10:00–18:00 from April to October and 10:00–17:00 from November to March. The ticket office closes at 17:20 and 16:20, respectively. See the museum’s programme for holiday closures.', tickets: 'Adults 50 MDL, university students and pensioners 20 MDL, school pupils 10 MDL. Admission is free on the last Thursday of the month.' },
      ro: { hours: 'De marți până duminică, 10:00–18:00 din aprilie până în octombrie și 10:00–17:00 din noiembrie până în martie. Casa de bilete se închide la 17:20, respectiv 16:20. Consultă programul muzeului pentru zilele de sărbătoare.', tickets: 'Adulți 50 MDL, studenți și pensionari 20 MDL, elevi 10 MDL. Intrarea este gratuită în ultima joi a lunii.' },
      es: { hours: 'De martes a domingo, de 10:00 a 18:00 entre abril y octubre, y de 10:00 a 17:00 entre noviembre y marzo. La taquilla cierra a las 17:20 y 16:20, respectivamente. Consulta el calendario del museo para los festivos.', tickets: 'Adultos 50 MDL, estudiantes universitarios y pensionistas 20 MDL, escolares 10 MDL. Entrada gratuita el último jueves del mes.' },
    },
  },
  'national-art-museum': {
    address: 'Strada 31 August 1989, 115',
    hoursUrl: 'https://www.mnam.md/en',
    ticketsUrl: 'https://www.mnam.md/en/tickets',
    copy: {
      zh: { hours: '周二至周日 10:00–18:00，周一闭馆。', tickets: '普通票 50 列伊，大学生及退休人员 25 列伊，中小学生 10 列伊。每月最后一个周三免票。' },
      en: { hours: 'Tuesday to Sunday, 10:00–18:00. Closed on Mondays.', tickets: 'General admission 50 MDL, university students and pensioners 25 MDL, school pupils 10 MDL. Admission is free on the last Wednesday of the month.' },
      ro: { hours: 'De marți până duminică, 10:00–18:00. Lunea este închis.', tickets: 'Intrare generală 50 MDL, studenți și pensionari 25 MDL, elevi 10 MDL. Intrarea este gratuită în ultima miercuri a lunii.' },
      es: { hours: 'De martes a domingo, de 10:00 a 18:00. Cierra los lunes.', tickets: 'Entrada general 50 MDL, estudiantes universitarios y pensionistas 25 MDL, escolares 10 MDL. Entrada gratuita el último miércoles del mes.' },
    },
  },
  'ethnography-museum': {
    address: 'Strada Mihail Kogălniceanu, 82',
    hoursUrl: 'https://www.muzeu.md/program/',
    ticketsUrl: 'https://www.muzeu.md/anunt-7/',
    copy: {
      zh: { hours: '4月至10月 10:00–18:00，11月至次年3月 10:00–17:00，闭馆前30分钟停止入场。周一及每月最后一个周三闭馆。', tickets: '成人 50 列伊，大学生及退休人员 25 列伊，中小学生 10 列伊。未满7岁的学龄前儿童免票。' },
      en: { hours: '10:00–18:00 from April to October and 10:00–17:00 from November to March. Last entry is 30 minutes before closing. Closed on Mondays and the last Wednesday of each month.', tickets: 'Adults 50 MDL, university students and pensioners 25 MDL, school pupils 10 MDL. Preschool children under seven enter free.' },
      ro: { hours: '10:00–18:00 din aprilie până în octombrie și 10:00–17:00 din noiembrie până în martie. Ultimul acces este cu 30 de minute înainte de închidere. Închis lunea și în ultima miercuri a fiecărei luni.', tickets: 'Adulți 50 MDL, studenți și pensionari 25 MDL, elevi 10 MDL. Copiii preșcolari sub șapte ani au acces gratuit.' },
      es: { hours: 'De 10:00 a 18:00 entre abril y octubre y de 10:00 a 17:00 entre noviembre y marzo. Último acceso 30 minutos antes del cierre. Cierra los lunes y el último miércoles de cada mes.', tickets: 'Adultos 50 MDL, estudiantes universitarios y pensionistas 25 MDL, escolares 10 MDL. Entrada gratuita para preescolares menores de siete años.' },
    },
  },
};
