// Мок-данные наборов открытых данных
const datasets = [
  {
    id: 'transport-routes',
    title: 'Маршруты общественного транспорта',
    description:
      'Сведения о маршрутах автобусов, троллейбусов и трамваев в городе, включая идентификаторы маршрутов и тип подвижного состава.',
    topic: 'Транспорт',
    agency: 'Департамент транспорта',
    formats: ['CSV', 'JSON', 'API'],
    updateFrequency: 'Ежемесячно',
    lastUpdated: '2026-02-01',
    quality: 'Высокое',
    status: 'published',
    useCases: [
      'Планирование оптимизации маршрутной сети и графиков движения.',
      'Интеграция с сервисами построения маршрутов и навигации.',
      'Аналитика транспортной доступности отдельных районов.'
    ],
    table: {
      headers: ['route_id', 'route_name', 'vehicle_type', 'stops_count'],
      rows: [
        ['A12', 'Площадь Центра — Вокзал', 'Автобус', '34'],
        ['T5', 'Центр — Северный район', 'Трамвай', '21'],
        ['B7', 'Кольцевой маршрут', 'Автобус', '48'],
        ['E2', 'Экспресс Аэропорт — Центр', 'Автобус', '8']
      ]
    }
  },
  {
    id: 'transport-stops',
    title: 'Остановки общественного транспорта',
    description:
      'Перечень остановочных пунктов с координатами, привязкой к маршрутам и типом остановки.',
    topic: 'Транспорт',
    agency: 'Департамент транспорта',
    formats: ['CSV', 'GeoJSON', 'API'],
    updateFrequency: 'Ежеквартально',
    lastUpdated: '2026-01-15',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Актуализация схем и расписаний остановок.',
      'Построение тепловых карт обеспеченности района остановками.',
      'Интеграция с картографическими сервисами.'
    ],
    table: {
      headers: ['stop_id', 'stop_name', 'latitude', 'longitude'],
      rows: [
        ['ST102', 'Площадь Центра', '56.8452', '60.6123'],
        ['ST310', 'Ул. Лесная, 15', '56.8567', '60.6329'],
        ['ST411', 'МКР Солнечный', '56.8321', '60.5981'],
        ['ST509', 'ЖД вокзал', '56.8423', '60.6129']
      ]
    }
  },
  {
    id: 'roads-repairs',
    title: 'Планы ремонта автомобильных дорог',
    description:
      'Перечень участков дорог с планируемыми сроками и видами ремонтных работ.',
    topic: 'Транспорт',
    agency: 'Департамент дорожного хозяйства',
    formats: ['CSV', 'JSON'],
    updateFrequency: 'Ежеквартально',
    lastUpdated: '2026-02-10',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Информирование граждан о планируемых перекрытиях дорог.',
      'Планирование альтернативных маршрутов общественного транспорта.',
      'Мониторинг исполнения дорожных программ.'
    ],
    table: {
      headers: ['segment_id', 'road_name', 'start_km', 'end_km'],
      rows: [
        ['RD-17', 'Трасса А370 Уссури', '12', '24'],
        ['RD-42', 'Ул. Набережная', '0', '3.2'],
        ['RD-58', 'Проспект Победы', '4.5', '9.1'],
        ['RD-73', 'Обход города', '0', '18.7']
      ]
    }
  },
  {
    id: 'healthcare-beds',
    title: 'Коечный фонд медицинских организаций',
    description:
      'Информация о количестве коек в стационарах медицинских организаций по типам койко-мест и муниципальным образованиям.',
    topic: 'Здравоохранение',
    agency: 'Министерство здравоохранения',
    formats: ['CSV', 'XLSX', 'API'],
    updateFrequency: 'Ежеквартально',
    lastUpdated: '2025-12-31',
    quality: 'Высокое',
    status: 'published',
    useCases: [
      'Планирование распределения ресурсов здравоохранения.',
      'Мониторинг обеспеченности койко-местами по территориям.',
      'Подготовка отчётности и аналитических записок.'
    ],
    table: {
      headers: ['year', 'municipality', 'total_beds', 'intensive_care_beds'],
      rows: [
        ['2023', 'Городской округ Центр', '1850', '120'],
        ['2023', 'Городской округ Северный', '1320', '80'],
        ['2023', 'Муниципальный район Южный', '940', '60'],
        ['2024', 'Городской округ Центр', '1905', '125']
      ]
    }
  },
  {
    id: 'healthcare-clinics',
    title: 'Амбулаторно-поликлинические учреждения',
    description:
      'Список поликлиник и амбулаторий региона с адресами и численностью прикреплённого населения.',
    topic: 'Здравоохранение',
    agency: 'Министерство здравоохранения',
    formats: ['CSV', 'JSON'],
    updateFrequency: 'Ежегодно',
    lastUpdated: '2025-10-01',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Планирование открытия новых медицинских пунктов.',
      'Оценка доступности первичной медпомощи.',
      'Интеграция с региональными медицинскими порталами.'
    ],
    table: {
      headers: ['clinic_id', 'clinic_name', 'municipality', 'attached_population'],
      rows: [
        ['CL-01', 'Городская поликлиника №1', 'Городской округ Центр', '38500'],
        ['CL-07', 'Детская поликлиника №3', 'Городской округ Северный', '12400'],
        ['CL-12', 'Амбулатория п. Лесной', 'Муниципальный район Южный', '3800'],
        ['CL-19', 'Поликлиника №7', 'Городской округ Центр', '28900']
      ]
    }
  },
  {
    id: 'education-schools',
    title: 'Общеобразовательные школы региона',
    description:
      'Перечень школ с указанием адреса, количества обучающихся и наполняемости классов.',
    topic: 'Образование',
    agency: 'Министерство образования',
    formats: ['CSV', 'JSON'],
    updateFrequency: 'Ежегодно',
    lastUpdated: '2025-09-01',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Анализ демографических тенденций и нагрузки на школы.',
      'Планирование строительства новых школ и пристроек.',
      'Информационное сопровождение родителей и СМИ.'
    ],
    table: {
      headers: ['school_id', 'school_name', 'students_total', 'avg_class_size'],
      rows: [
        ['SCH101', 'Лицей № 1', '980', '24'],
        ['SCH203', 'Гимназия № 5', '740', '23'],
        ['SCH315', 'Школа № 42', '1120', '27'],
        ['SCH420', 'Школа № 7', '680', '22']
      ]
    }
  },
  {
    id: 'education-kindergartens',
    title: 'Дошкольные образовательные учреждения',
    description:
      'Сведения о детских садах региона, количестве мест и наличии очередей.',
    topic: 'Образование',
    agency: 'Министерство образования',
    formats: ['CSV'],
    updateFrequency: 'Ежеквартально',
    lastUpdated: '2026-01-20',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Мониторинг обеспеченности дошкольными местами.',
      'Планирование строительства новых детских садов.',
      'Информирование родителей о наличии мест.'
    ],
    table: {
      headers: ['kindergarten_id', 'name', 'municipality', 'places_total'],
      rows: [
        ['KG-01', 'Детский сад №12', 'Городской округ Центр', '220'],
        ['KG-09', 'Детский сад №4', 'Городской округ Северный', '180'],
        ['KG-15', 'Детский сад «Солнышко»', 'Муниципальный район Южный', '140'],
        ['KG-22', 'Детский сад №7', 'Городской округ Центр', '200']
      ]
    }
  },
  {
    id: 'environment-air',
    title: 'Качество атмосферного воздуха',
    description:
      'Измерения концентраций загрязняющих веществ на постах наблюдения по городу.',
    topic: 'Экология',
    agency: 'Министерство природных ресурсов',
    formats: ['CSV', 'JSON', 'API'],
    updateFrequency: 'По мере появления',
    lastUpdated: '2026-02-20',
    quality: 'Высокое',
    status: 'draft',
    useCases: [
      'Оценка экологической обстановки в отдельных районах.',
      'Информирование населения о превышениях ПДК.',
      'Поддержка решений по экологической политике.'
    ],
    table: {
      headers: ['station_id', 'date', 'pm10', 'pm25', 'no2'],
      rows: [
        ['ST-01', '2026-02-15', '32', '18', '42'],
        ['ST-02', '2026-02-15', '28', '15', '36'],
        ['ST-03', '2026-02-15', '41', '22', '50'],
        ['ST-01', '2026-02-16', '35', '20', '44']
      ]
    }
  },
  {
    id: 'environment-water',
    title: 'Качество поверхностных вод',
    description:
      'Показатели качества воды в реках и озёрах региона по результатам мониторинга.',
    topic: 'Экология',
    agency: 'Министерство природных ресурсов',
    formats: ['CSV', 'JSON'],
    updateFrequency: 'Ежеквартально',
    lastUpdated: '2025-11-10',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Оценка состояния водных объектов.',
      'Поддержка решений по экологическим мероприятиям.',
      'Информирование населения о качестве воды.'
    ],
    table: {
      headers: ['water_body', 'date', 'oxygen', 'ph'],
      rows: [
        ['Река Р.', '2025-09-01', '8.1', '7.2'],
        ['Озеро С.', '2025-09-01', '7.4', '7.0'],
        ['Река Л.', '2025-09-01', '7.9', '7.3'],
        ['Река Р.', '2025-12-01', '8.0', '7.2']
      ]
    }
  },
  {
    id: 'economy-budget',
    title: 'Исполнение регионального бюджета',
    description:
      'Данные об исполнении регионального бюджета по разделам и подразделам классификации расходов.',
    topic: 'Экономика',
    agency: 'Министерство финансов',
    formats: ['CSV', 'XLSX', 'API'],
    updateFrequency: 'Ежеквартально',
    lastUpdated: '2025-12-31',
    quality: 'Высокое',
    status: 'published',
    useCases: [
      'Оценка прозрачности бюджетного процесса.',
      'Подготовка аналитики по структуре расходов.',
      'Информационная поддержка общественного контроля.'
    ],
    table: {
      headers: ['year', 'section', 'amount_mln_rub'],
      rows: [
        ['2024', 'Образование', '12540'],
        ['2024', 'Здравоохранение', '9820'],
        ['2024', 'Транспорт', '7640'],
        ['2024', 'Социальная политика', '11230']
      ]
    }
  },
  {
    id: 'demography-population',
    title: 'Численность населения по муниципальным образованиям',
    description:
      'Динамика численности постоянного населения по муниципальным образованиям региона.',
    topic: 'Население',
    agency: 'Комитет по статистике',
    formats: ['CSV', 'JSON'],
    updateFrequency: 'Ежегодно',
    lastUpdated: '2025-01-15',
    quality: 'Высокое',
    status: 'published',
    useCases: [
      'Долгосрочное планирование развития территорий.',
      'Оценка миграционных процессов.',
      'Подготовка демографических прогнозов.'
    ],
    table: {
      headers: ['year', 'municipality', 'population'],
      rows: [
        ['2022', 'Городской округ Центр', '612300'],
        ['2022', 'Городской округ Северный', '248900'],
        ['2022', 'Муниципальный район Южный', '134200'],
        ['2023', 'Городской округ Центр', '610800']
      ]
    }
  },
  {
    id: 'tourism-objects',
    title: 'Туристические объекты региона',
    description:
      'Список ключевых туристических объектов с указанием местоположения и типа.',
    topic: 'Туризм',
    agency: 'Агентство по туризму',
    formats: ['CSV', 'GeoJSON'],
    updateFrequency: 'Ежегодно',
    lastUpdated: '2025-07-01',
    quality: 'Среднее',
    status: 'published',
    useCases: [
      'Разработка туристических маршрутов.',
      'Информационная поддержка туристических сервисов.',
      'Популяризация туристического потенциала региона.'
    ],
    table: {
      headers: ['object_id', 'name', 'type', 'municipality'],
      rows: [
        ['TR-01', 'Набережная города', 'Городская инфраструктура', 'Городской округ Центр'],
        ['TR-05', 'Горнолыжный комплекс', 'Спортивный объект', 'Муниципальный район Южный'],
        ['TR-12', 'Исторический музей', 'Культура', 'Городской округ Центр'],
        ['TR-19', 'Природный парк', 'Природный объект', 'Городской округ Северный']
      ]
    }
  }
];

// Мок-данные приложений на основе открытых данных
const applications = [
  {
    id: 'prim-routes',
    name: 'Маршруты Приморья',
    description: 'Онлайн-карта общественного транспорта с построением маршрутов.',
    owner: 'Департамент транспорта',
    usesDatasets: ['transport-routes', 'transport-stops']
  },
  {
    id: 'open-budget',
    name: 'Открытый бюджет региона',
    description: 'Визуализация структуры и динамики исполнения бюджета.',
    owner: 'Министерство финансов',
    usesDatasets: ['economy-budget']
  },
  {
    id: 'health-map',
    name: 'Карта доступности медицины',
    description:
      'Оценка времени доезда до ближайших медучреждений и загрузки коек.',
    owner: 'Министерство здравоохранения',
    usesDatasets: ['healthcare-beds', 'healthcare-clinics']
  },
  {
    id: 'green-city',
    name: 'Зелёный город',
    description: 'Мониторинг качества воздуха и воды для жителей.',
    owner: 'Министерство природных ресурсов',
    usesDatasets: ['environment-air', 'environment-water']
  }
];

// Мок-данные по использованию API по месяцам (условные значения)
const apiUsageSeries = [
  { month: 'Мар', value: 8200 },
  { month: 'Апр', value: 9100 },
  { month: 'Май', value: 10250 },
  { month: 'Июн', value: 9800 },
  { month: 'Июл', value: 11320 },
  { month: 'Авг', value: 12640 },
  { month: 'Сен', value: 13210 },
  { month: 'Окт', value: 14180 },
  { month: 'Ноя', value: 15230 },
  { month: 'Дек', value: 16540 },
  { month: 'Янв', value: 15890 },
  { month: 'Фев', value: 17120 }
];

// Метрики и вычисления
function computeMetrics() {
  const datasetCount = datasets.length;
  const agencies = [...new Set(datasets.map((d) => d.agency))];
  const agencyCount = agencies.length;
  const apiCapableCount = datasets.filter((d) =>
    d.formats.includes('API')
  ).length;
  const appsCount = applications.length;

  const apiCallsPerMonth =
    apiUsageSeries.length > 0
      ? apiUsageSeries[apiUsageSeries.length - 1].value
      : 0;

  return {
    datasetCount,
    agencyCount,
    apiCapableCount,
    appsCount,
    apiCallsPerMonth
  };
}

function getLatestUpdates(limit = 6) {
  return [...datasets]
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
    .slice(0, limit);
}

// Навигация по вьюхам
function setupViewNavigation() {
  const views = document.querySelectorAll('.view');
  const navLinks = document.querySelectorAll('.nav-link');

  function activateView(targetId) {
    views.forEach((view) => {
      view.classList.toggle('view--active', view.id === targetId);
    });
    navLinks.forEach((link) => {
      const linkTarget = link.getAttribute('data-view-target');
      link.classList.toggle('is-active', linkTarget === targetId);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-view-target');
      if (target) {
        activateView(target);
      }
    });
  });

  // Кнопки из других разделов (кроме навигации)
  document.querySelectorAll('[data-view-target]').forEach((button) => {
    const isNav = button.classList.contains('nav-link');
    if (isNav) return;
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-view-target');
      if (target) {
        activateView(target);
      }
    });
  });

  return { activateView };
}

// Главная: поиск, приложения и последние обновления
function setupHome(activateView) {
  const appsListEl = document.getElementById('appsList');
  const latestUpdatesTable = document.getElementById('latestUpdatesTable');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const globalSearchBtn = document.getElementById('globalSearchBtn');

  if (appsListEl) {
    appsListEl.innerHTML = '';
    applications.forEach((app) => {
      const li = document.createElement('li');
      li.className = 'app-item';
      li.innerHTML = `
        <div class="app-item-name">${app.name}</div>
        <div class="app-item-description">${app.description}</div>
        <div class="app-item-meta">
          <span class="chip">${app.owner}</span>
          <span class="chip">Наборы: ${app.usesDatasets.length}</span>
        </div>
      `;
      appsListEl.appendChild(li);
    });
  }

  if (latestUpdatesTable) {
    const latest = getLatestUpdates(6);
    latestUpdatesTable.innerHTML = `
      <thead>
        <tr>
          <th>Дата</th>
          <th>Набор данных</th>
          <th>Ведомство</th>
          <th>Тематика</th>
          <th>Периодичность</th>
        </tr>
      </thead>
      <tbody>
        ${latest
          .map(
            (d) => `
          <tr>
            <td>${d.lastUpdated}</td>
            <td>${d.title}</td>
            <td>${d.agency}</td>
            <td>${d.topic}</td>
            <td>${d.updateFrequency}</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    `;
  }

  function goToCatalogWithQuery() {
    const query = globalSearchInput?.value.trim() ?? '';
    const catalogInput = document.getElementById('searchInput');
    if (catalogInput && query) {
      catalogInput.value = query;
      const event = new Event('input', { bubbles: true });
      catalogInput.dispatchEvent(event);
    }
    activateView('catalogView');
  }

  if (globalSearchBtn && globalSearchInput) {
    globalSearchBtn.addEventListener('click', goToCatalogWithQuery);
    globalSearchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        goToCatalogWithQuery();
      }
    });
  }
}

// Каталог данных и фильтры
function setupCatalog(activateView) {
  const listEl = document.getElementById('datasetsList');
  const countEl = document.getElementById('catalogCount');
  const searchInput = document.getElementById('searchInput');
  const topicFilter = document.getElementById('topicFilter');
  const agencyFilter = document.getElementById('agencyFilter');
  const formatFilter = document.getElementById('formatFilter');
  const resetBtn = document.getElementById('resetFiltersBtn');

  const topics = [...new Set(datasets.map((d) => d.topic))];
  const agencies = [...new Set(datasets.map((d) => d.agency))];
  const formats = [...new Set(datasets.flatMap((d) => d.formats))];

  topics.forEach((topic) => {
    const opt = document.createElement('option');
    opt.value = topic;
    opt.textContent = topic;
    topicFilter.appendChild(opt);
  });

  agencies.forEach((agency) => {
    const opt = document.createElement('option');
    opt.value = agency;
    opt.textContent = agency;
    agencyFilter.appendChild(opt);
  });

  formats.forEach((fmt) => {
    const opt = document.createElement('option');
    opt.value = fmt;
    opt.textContent = fmt;
    formatFilter.appendChild(opt);
  });

  function renderList(items) {
    listEl.innerHTML = '';
    items.forEach((dataset) => {
      const card = document.createElement('article');
      card.className = 'card dataset-card';
      card.innerHTML = `
        <div class="dataset-card-header">
          <div>
            <div class="dataset-card-title">${dataset.title}</div>
            <div class="dataset-card-agency">${dataset.agency}</div>
          </div>
          <div class="chip chip--accent">${dataset.topic}</div>
        </div>
        <p class="dataset-card-description">${dataset.description}</p>
        <div class="dataset-card-meta">
          <div class="chips">
            <span class="chip">${dataset.updateFrequency}</span>
            <span class="chip">${dataset.formats.join(', ')}</span>
          </div>
          <span class="chip ${
            dataset.status === 'published'
              ? 'chip--success'
              : 'chip--warning'
          }">
            ${dataset.status === 'published' ? 'Опубликован' : 'Черновик'}
          </span>
        </div>
      `;
      card.addEventListener('click', () => {
        renderDatasetDetail(dataset, activateView);
      });
      listEl.appendChild(card);
    });
    countEl.textContent = items.length.toString();
  }

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const topic = topicFilter.value;
    const agency = agencyFilter.value;
    const format = formatFilter.value;

    const filtered = datasets.filter((d) => {
      const matchesQuery =
        !query ||
        d.title.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query);
      const matchesTopic = !topic || d.topic === topic;
      const matchesAgency = !agency || d.agency === agency;
      const matchesFormat = !format || d.formats.includes(format);
      return matchesQuery && matchesTopic && matchesAgency && matchesFormat;
    });

    renderList(filtered);
  }

  searchInput.addEventListener('input', applyFilters);
  topicFilter.addEventListener('change', applyFilters);
  agencyFilter.addEventListener('change', applyFilters);
  formatFilter.addEventListener('change', applyFilters);

  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    topicFilter.value = '';
    agencyFilter.value = '';
    formatFilter.value = '';
    renderList(datasets);
  });

  renderList(datasets);
}

// Детальная карточка набора
function renderDatasetDetail(dataset, activateView) {
  const titleEl = document.getElementById('detailTitle');
  const subtitleEl = document.getElementById('detailSubtitle');
  const chipsEl = document.getElementById('detailChips');
  const metaEl = document.getElementById('detailMeta');
  const longDescriptionEl = document.getElementById('detailLongDescription');
  const useCasesEl = document.getElementById('detailUseCases');
  const tableEl = document.getElementById('detailTable');
  const chartEl = document.getElementById('detailChart');
  const apiBtn = document.getElementById('detailToApiBtn');

  titleEl.textContent = dataset.title;
  subtitleEl.textContent = dataset.description;

  chipsEl.innerHTML = '';
  const topicChip = document.createElement('span');
  topicChip.className = 'chip chip--accent';
  topicChip.textContent = dataset.topic;
  chipsEl.appendChild(topicChip);

  dataset.formats.forEach((fmt) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = fmt;
    chipsEl.appendChild(chip);
  });

  metaEl.innerHTML = '';
  const metaItems = [
    { label: 'Ведомство', value: dataset.agency },
    { label: 'Периодичность', value: dataset.updateFrequency },
    { label: 'Актуальность', value: dataset.lastUpdated },
    { label: 'Качество данных', value: dataset.quality }
  ];
  metaItems.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'detail-meta-item';
    div.innerHTML = `
      <span class="detail-meta-label">${item.label}</span>
      <span class="detail-meta-value">${item.value}</span>
    `;
    metaEl.appendChild(div);
  });

  longDescriptionEl.textContent = dataset.description;

  useCasesEl.innerHTML = '';
  dataset.useCases.forEach((useCase) => {
    const li = document.createElement('li');
    li.textContent = useCase;
    useCasesEl.appendChild(li);
  });

  tableEl.innerHTML = '';
  const thead = document.createElement('thead');
  thead.innerHTML = `
    <tr>
      ${dataset.table.headers.map((h) => `<th>${h}</th>`).join('')}
    </tr>
  `;
  const tbody = document.createElement('tbody');
  dataset.table.rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = row.map((cell) => `<td>${cell}</td>`).join('');
    tbody.appendChild(tr);
  });
  tableEl.appendChild(thead);
  tableEl.appendChild(tbody);

  chartEl.innerHTML = '';
  const barsWrapper = document.createElement('div');
  barsWrapper.className = 'chart-bars';
  const values = dataset.table.rows.map((row) => {
    const numeric = Number(
      row
        .slice(1)
        .map((v) => Number(v))
        .find((v) => !Number.isNaN(v))
    );
    return Number.isNaN(numeric) ? 10 : numeric;
  });
  const max = values.length ? Math.max(...values) : 1;
  dataset.table.rows.forEach((row, index) => {
    const container = document.createElement('div');
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    const value = values[index];
    const height = 20 + (value / max) * 60;
    bar.style.height = `${height}%`;
    const label = document.createElement('div');
    label.className = 'chart-bar-label';
    label.textContent = row[0];
    container.appendChild(bar);
    container.appendChild(label);
    barsWrapper.appendChild(container);
  });
  chartEl.appendChild(barsWrapper);

  apiBtn.onclick = () => {
    const baseUrl = 'https://demo.opendata.gov/api/v1/datasets/';
    const codeBlocks = document.querySelectorAll('#developersView .code-block');
    if (codeBlocks[0]) {
      codeBlocks[0].textContent = `GET /api/v1/datasets/${dataset.id}/records?limit=100&offset=0`;
    }
    if (codeBlocks[1]) {
      codeBlocks[1].textContent = `curl -X GET \\
\"${baseUrl}${dataset.id}/records?limit=50\" \\
  -H \"X-API-Key: <ВАШ_API_КЛЮЧ>\"`;
    }
    activateView('developersView');
  };

  activateView('datasetDetailView');
}

// Таб-панели
function setupTabs() {
  document.querySelectorAll('[data-tabs-root]').forEach((tabsRoot) => {
    const triggers = tabsRoot.querySelectorAll('.tabs-trigger');
    const panels = tabsRoot.querySelectorAll('.tabs-panel');
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const targetId = trigger.getAttribute('data-tab-target');
        triggers.forEach((t) => t.classList.remove('is-active'));
        panels.forEach((panel) =>
          panel.classList.toggle(
            'tabs-panel--active',
            panel.id === targetId
          )
        );
        trigger.classList.add('is-active');
      });
    });
  });
}

// Кабинет ведомства
function setupAgencyCabinet() {
  const table = document.getElementById('agencyDatasetsTable');
  const agencyName = 'Департамент транспорта';
  const agencyDatasets = datasets.filter((d) => d.agency === agencyName);

  table.innerHTML = `
    <thead>
      <tr>
        <th>Набор</th>
        <th>Тематика</th>
        <th>Форматы</th>
        <th>Статус</th>
        <th>Обновлён</th>
      </tr>
    </thead>
    <tbody>
      ${agencyDatasets
        .map(
          (d) => `
        <tr>
          <td>${d.title}</td>
          <td>${d.topic}</td>
          <td>${d.formats.join(', ')}</td>
          <td>
            <span class="status-pill ${
              d.status === 'published'
                ? 'status-pill--published'
                : 'status-pill--draft'
            }">
              ${d.status === 'published' ? 'Опубликован' : 'Черновик'}
            </span>
          </td>
          <td>${d.lastUpdated}</td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  `;
}

// Мастер (wizard) публикации
function setupWizard() {
  const root = document.querySelector('[data-wizard-root]');
  if (!root) return;

  const steps = Array.from(root.querySelectorAll('.wizard-step'));
  const panels = Array.from(root.querySelectorAll('.wizard-panel'));
  const prevBtn = root.querySelector('[data-wizard-prev]');
  const nextBtn = root.querySelector('[data-wizard-next]');
  let currentStep = 1;

  function updateWizard() {
    steps.forEach((stepEl) => {
      const step = Number(stepEl.getAttribute('data-step'));
      stepEl.classList.toggle('is-active', step === currentStep);
    });
    panels.forEach((panel) => {
      const step = Number(panel.getAttribute('data-step-panel'));
      panel.classList.toggle('wizard-panel--active', step === currentStep);
    });
    prevBtn.disabled = currentStep === 1;
    nextBtn.textContent =
      currentStep === steps.length ? 'Опубликовать' : 'Далее';
  }

  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep -= 1;
      updateWizard();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentStep < steps.length) {
      currentStep += 1;
      updateWizard();
    } else {
      alert(
        'В демо-версии набор не сохраняется, но этот шаг показывает финал публикации.'
      );
    }
  });

  updateWizard();
}

// Дашборд руководителя
function setupDashboard() {
  const agenciesTable = document.getElementById('dashboardAgenciesTable');
  const topicsChart = document.getElementById('dashboardTopicsChart');
  const apiChart = document.getElementById('dashboardApiChart');

  const byAgency = new Map();
  const byTopic = new Map();

  datasets.forEach((d) => {
    byAgency.set(d.agency, (byAgency.get(d.agency) || 0) + 1);
    byTopic.set(d.topic, (byTopic.get(d.topic) || 0) + 1);
  });

  agenciesTable.innerHTML = `
    <thead>
      <tr>
        <th>Ведомство</th>
        <th>Наборов данных</th>
      </tr>
    </thead>
    <tbody>
      ${Array.from(byAgency.entries())
        .map(
          ([agency, count]) => `
        <tr>
          <td>${agency}</td>
          <td>${count}</td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  `;

  topicsChart.innerHTML = '';
  const maxTopics = Math.max(...byTopic.values(), 1);
  Array.from(byTopic.entries()).forEach(([topic, count]) => {
    const wrapper = document.createElement('div');
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.style.height = `${20 + (count / maxTopics) * 60}%`;
    const label = document.createElement('div');
    label.className = 'chart-bar-label';
    label.textContent = topic;
    wrapper.appendChild(bar);
    wrapper.appendChild(label);
    topicsChart.appendChild(wrapper);
  });

  apiChart.innerHTML = '';
  const usageWrapper = document.createElement('div');
  usageWrapper.className = 'chart-bars';
  const maxUsage = Math.max(...apiUsageSeries.map((p) => p.value), 1);
  apiUsageSeries.forEach((point) => {
    const wrapper = document.createElement('div');
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.style.height = `${20 + (point.value / maxUsage) * 60}%`;
    const label = document.createElement('div');
    label.className = 'chart-bar-label';
    label.textContent = point.month;
    wrapper.appendChild(bar);
    wrapper.appendChild(label);
    usageWrapper.appendChild(wrapper);
  });
  apiChart.appendChild(usageWrapper);
  const caption = document.createElement('div');
  caption.className = 'chart-line-caption';
  caption.textContent = 'API‑запросы за последние 12 месяцев (мок‑данные)';
  apiChart.appendChild(caption);
}

// Инициализация
function init() {
  const { datasetCount, agencyCount, appsCount, apiCallsPerMonth } =
    computeMetrics();

  const metricDatasets = document.getElementById('metricDatasets');
  const metricAgencies = document.getElementById('metricAgencies');
  const metricApps = document.getElementById('metricApps');
  const metricApiCalls = document.getElementById('metricApiCalls');

  if (metricDatasets) {
    metricDatasets.textContent = datasetCount.toString();
  }
  if (metricAgencies) {
    metricAgencies.textContent = agencyCount.toString();
  }
  if (metricApps) {
    metricApps.textContent = appsCount.toString();
  }
  if (metricApiCalls) {
    metricApiCalls.textContent = apiCallsPerMonth.toLocaleString('ru-RU');
  }

  const { activateView } = setupViewNavigation();
  setupHome(activateView);
  setupCatalog(activateView);
  setupTabs();
  setupAgencyCabinet();
  setupWizard();
  setupDashboard();
}

document.addEventListener('DOMContentLoaded', init);

