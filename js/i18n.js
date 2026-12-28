// Traduções PT-BR / EN e seletor de idioma (sem dependências).
(function () {
   document.documentElement.classList.add('has-i18n');
   var STORAGE_KEY = 'douglaz-lang';

   var dict = {
      'pt-br': {
         description: 'Desenvolvedor de Software | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         og_title: 'Douglaz Silva - Desenvolvedor de Software',
         og_description: 'Desenvolvedor de Software | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         intro: 'Desenvolvedor de Software | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         about: 'Desenvolvedor de software com experiência na concepção e entrega de aplicações robustas no Backend, Web e Mobile. Atuei no desenvolvimento de microsserviços escaláveis, modernização de arquiteturas de sistemas e criação de ecossistemas nativos e cross-platform.',
         h_about: 'Sobre',
         h_network: 'Contato',
         location: 'Teresina, Piauí, Brasil',
         h_professional: 'Experiência profissional',
         exp_android: 'Android Developer - PDVPlus · Autônomo (2019 - atual)',
         exp_teacher: 'Professor do Ensino Profissional e Tecnológico - SEDUC-PI (2025 - 2026)',
         exp_cesar: 'Software Engineer - CESAR (2021 - 2023)',
         exp_meta: 'Full Stack Developer - Meta (2021)',
         exp_rich: 'Desenvolvedor - Rich Publicidade (2020 - 2021)',
         h_projects: 'Projetos',
         proj_marmi_desc: 'Catálogo de educação tecnológica voluntária',
         sub_kotlin: 'Kotlin & Compose',
         m_horizonte: 'Horizonte - teste vocacional que sugere carreiras compatíveis com o perfil',
         m_memotiva: 'Memotiva - bem-estar com frases diárias, favoritos e notificações',
         m_myptt: 'MyPTT - comunicação Push-to-Talk com servidor WebSocket',
         m_perifdig: 'PerifDig - controle remoto do computador pelo celular via Wi-Fi ou Bluetooth',
         m_participai: 'Participai - enquetes em tempo real com painel Angular e app Android',
         m_rasgaseda: 'RasgaSeda - rede social gamificada de elogios com moderação por IA',
         m_recebaai: 'RecebaAi - gestão de clientes e cobranças com WhatsApp e PIX',
         m_domesario: 'Domesario - eleições digitais com validação de eleitor por QR Code',
         m_studentvoice: 'StudentVoice - coleta de feedback acadêmico em tempo real',
         sub_java_xml: 'Java & XML',
         m_urna: 'Urna Eletrônica - simulação da urna eletrônica brasileira',
         proj_aid_desc: 'Estúdio de desenvolvimento de software',
         sub_web: 'Web',
         a_geraki: 'Geraki - avaliações alinhadas à BNCC com geração de questões por IA',
         a_tiravoz: 'TiraVoz - separação de voz e instrumental de músicas',
         a_galeria: 'Galeria de Cadernos - feed de atividades, tarefas e correção',
         a_marcenaria: 'Marcenaria Rústica - catálogo, painel administrativo e app Android',
         a_agente: 'A gente se Resolve - gestão de eventos com inscrições e confirmação',
         a_pdvplus: 'PDVPlus - frente de caixa e retaguarda para varejo',
         a_comandaplus: 'ComandaPlus - comandas e gestão para bares e restaurantes',
         sub_mobile: 'Mobile',
         a_tamarcado: 'TaMarcado - correção de cartão-resposta pela câmera',
         a_babyjourney: 'BabyJourney - diário do bebê com mamadas, sono e atividades',
         a_questaoaki: 'QuestãoAki - simulados por tema para concursos públicos',
         a_listaki: 'ListAki - listas de compras com funcionamento offline',
         a_agente_app: 'A gente se Resolve App - palestras em vídeo, áudio e PDF',
         a_pdvplus_mobile: 'PDVPlus Mobile - vendas, pagamentos e impressão Bluetooth',
         a_comandaplus_mobile: 'ComandaPlus Mobile - mesas, pedidos e fechamento de conta',
         sub_ai: 'IA',
         a_objectid: 'Object Identifier - bot de WhatsApp que identifica produtos por foto',
         sub_games: 'Jogos',
         a_brother: 'Brother Fighter - jogo de luta para navegador em Three.js',
         h_education: 'Formação & Certificações',
         sub_education: 'Formação',
         edu_1: 'Análise e Desenvolvimento de Sistemas - Associação de Ensino Superior do Piauí (2016 - 2017)',
         edu_2: 'Pós-graduação Lato Sensu - Especialização, Tecnologia Inovação e Inteligência - CESAR School (2022 - 2023)',
         sub_certifications: 'Certificações',
         cert_1: 'Fundamentos em Cibersegurança - IBSEC (2023)',
         cert_2: 'Scrum Fundamentals Certified (SFC™) - VMEdu (2017, expirado em 2020)',
         sub_courses: 'Cursos',
         course_1: 'Fundamentos de Gestão de TI (FGV)',
         course_2: 'Secure Software Development (Pluralsight)',
         course_3: 'Avaliação de Usabilidade (Lumina - UFRGS)',
         h_skills: 'Competências',
         sub_languages: 'Linguagens',
         skills_lang: 'Java, Kotlin, Python, JavaScript, TypeScript',
         skills_mobile: 'Android, Jetpack Compose, Material 3, Hilt, Coroutines, Navigation Compose, Flutter, React Native, .NET MAUI',
         skills_web: 'Angular, Angular Material, React',
         sub_backend: 'Backend & Dados',
         skills_backend: 'Spring Boot, Microsserviços, API REST, Firebase, Firestore, Realtime Database, SQL, PostgreSQL, MongoDB, NoSQL, ASP.NET Core',
         sub_tools: 'Ferramentas & Outros',
         skills_tools: 'Docker, CI/CD, Apache Kafka, Git, JUnit, Mockito, SonarQube, Scrum, User Experience',
         h_clients: 'Experiência com clientes',
         h_recognitions: 'Reconhecimentos',
         rec_1: 'Professor Orientador - Programa Do Piauí para o Mundo 2026 - SEDUC-PI (2026)',
         rec_2: 'Kotlin, Jetpack Compose e Inteligência Artificial'
      },
      en: {
         description: 'Software Developer | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         og_title: 'Douglaz Silva - Software Developer',
         og_description: 'Software Developer | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         intro: 'Software Developer | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         about: 'Software developer with experience designing and delivering robust applications across Backend, Web and Mobile. I have worked on scalable microservices, modernizing system architectures and building native and cross-platform ecosystems.',
         h_about: 'About',
         h_network: 'Network',
         location: 'Teresina, Piauí, Brazil',
         h_professional: 'Professional experience',
         exp_android: 'Android Developer - PDVPlus · Freelance (2019 - present)',
         exp_teacher: 'Vocational & Technical Education Teacher - SEDUC-PI (2025 - 2026)',
         exp_cesar: 'Software Engineer - CESAR (2021 - 2023)',
         exp_meta: 'Full Stack Developer - Meta (2021)',
         exp_rich: 'Developer - Rich Publicidade (2020 - 2021)',
         h_projects: 'Projects',
         proj_marmi_desc: 'Volunteer technology education catalog',
         sub_kotlin: 'Kotlin & Compose',
         m_horizonte: 'Horizonte - career assessment suggesting compatible paths',
         m_memotiva: 'Memotiva - wellness app with daily quotes, favorites and notifications',
         m_myptt: 'MyPTT - push-to-talk communication with WebSocket server',
         m_perifdig: 'PerifDig - remote PC control from phone via Wi-Fi or Bluetooth',
         m_participai: 'Participai - real-time polls with Angular panel and Android app',
         m_rasgaseda: 'RasgaSeda - gamified compliment network with AI moderation',
         m_recebaai: 'RecebaAi - customer and billing management with WhatsApp and PIX',
         m_domesario: 'Domesario - digital voting with QR Code voter validation',
         m_studentvoice: 'StudentVoice - real-time academic feedback collection',
         sub_java_xml: 'Java & XML',
         m_urna: 'Electronic Ballot - simulation of the Brazilian voting machine',
         proj_aid_desc: 'Software development studio',
         sub_web: 'Web',
         a_geraki: 'Geraki - BNCC-aligned assessments with AI question generation',
         a_tiravoz: 'TiraVoz - separates vocals and instrumentals from songs',
         a_galeria: 'Galeria de Cadernos - activity feed, assignments and grading',
         a_marcenaria: 'Marcenaria Rústica - catalog, admin panel and Android app',
         a_agente: 'A gente se Resolve - event management with registrations and confirmations',
         a_pdvplus: 'PDVPlus - point of sale and back office for retail',
         a_comandaplus: 'ComandaPlus - tabs and management for bars and restaurants',
         sub_mobile: 'Mobile',
         a_tamarcado: 'TaMarcado - answer-sheet grading via phone camera',
         a_babyjourney: 'BabyJourney - baby log for feeding, sleep and activities',
         a_questaoaki: 'QuestãoAki - topic-based mock exams for civil service',
         a_listaki: 'ListAki - shopping lists with offline support',
         a_agente_app: 'A gente se Resolve App - talks in video, audio and PDF',
         a_pdvplus_mobile: 'PDVPlus Mobile - sales, payments and Bluetooth printing',
         a_comandaplus_mobile: 'ComandaPlus Mobile - tables, orders and checkout',
         sub_ai: 'AI',
         a_objectid: 'Object Identifier - WhatsApp bot that identifies products from photos',
         sub_games: 'Games',
         a_brother: 'Brother Fighter - browser fighting game built with Three.js',
         h_education: 'Education & Certifications',
         sub_education: 'Education',
         edu_1: 'Systems Analysis and Development - Associação de Ensino Superior do Piauí (2016 - 2017)',
         edu_2: 'Postgraduate Specialization - Technology, Innovation and Intelligence - CESAR School (2022 - 2023)',
         sub_certifications: 'Certifications',
         cert_1: 'Cybersecurity Fundamentals - IBSEC (2023)',
         cert_2: 'Scrum Fundamentals Certified (SFC™) - VMEdu (2017, expired 2020)',
         sub_courses: 'Courses',
         course_1: 'IT Management Fundamentals (FGV)',
         course_2: 'Secure Software Development (Pluralsight)',
         course_3: 'Usability Evaluation (Lumina - UFRGS)',
         h_skills: 'Skills',
         sub_languages: 'Languages',
         skills_lang: 'Java, Kotlin, Python, JavaScript, TypeScript',
         skills_mobile: 'Android, Jetpack Compose, Material 3, Hilt, Coroutines, Navigation Compose, Flutter, React Native, .NET MAUI',
         skills_web: 'Angular, Angular Material, React',
         sub_backend: 'Backend & Data',
         skills_backend: 'Spring Boot, Microservices, API REST, Firebase, Firestore, Realtime Database, SQL, PostgreSQL, MongoDB, NoSQL, ASP.NET Core',
         sub_tools: 'Tools & Other',
         skills_tools: 'Docker, CI/CD, Apache Kafka, Git, JUnit, Mockito, SonarQube, Scrum, User Experience',
         h_clients: 'Client experience',
         h_recognitions: 'Recognitions',
         rec_1: 'Faculty Advisor - Programa Do Piauí para o Mundo 2026 - SEDUC-PI (2026)',
         rec_2: 'Kotlin, Jetpack Compose and Artificial Intelligence'
      }
   };

   function detect() {
      try {
         var saved = localStorage.getItem(STORAGE_KEY);
         if (saved && dict[saved]) return saved;
      } catch (e) {}
      var nav = (navigator.language || '').toLowerCase();
      return nav.indexOf('pt') === 0 ? 'pt-br' : 'en';
   }

   function apply(lang) {
      var t = dict[lang] || dict['pt-br'];
      document.documentElement.lang = lang;

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
         var value = t[el.getAttribute('data-i18n')];
         if (value !== undefined) el.textContent = value;
      });

      document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
         var value = t[el.getAttribute('data-i18n-attr')];
         if (value !== undefined) el.setAttribute('content', value);
      });

      document.querySelectorAll('.lang-switch button').forEach(function (btn) {
         btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
      });

      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      if (typeof window.rebuildIntro === 'function') {
         window.rebuildIntro();
      }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'language_change', language: lang });
   }

   function init() {
      apply(detect());
      document.querySelectorAll('.lang-switch button').forEach(function (btn) {
         btn.addEventListener('click', function () {
            apply(btn.getAttribute('data-lang'));
         });
      });
   }

   window.siteI18n = { init: init, apply: apply };
})();
