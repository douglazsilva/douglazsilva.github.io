// Traduções PT-BR / EN e seletor de idioma (sem dependências).
(function () {
   document.documentElement.classList.add('has-i18n');
   var STORAGE_KEY = 'douglaz-lang';

   var dict = {
      'pt-br': {
         description: 'Engenheiro de Software | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         og_title: 'Douglaz Silva - Engenheiro de Software',
         og_description: 'Engenheiro de Software | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         intro: 'Engenheiro de Software | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         about: 'Engenheiro de software com experiência na concepção e entrega de aplicações robustas no Backend, Web e Mobile. Atuei no desenvolvimento de microsserviços escaláveis, modernização de arquiteturas de sistemas e criação de ecossistemas nativos e cross-platform.',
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
         proj_aid_desc: 'Estúdio de desenvolvimento de software',
         sub_web: 'Web',
         sub_mobile: 'Mobile',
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
         rec_1: 'Professor orientador da equipe finalista - Programa Do Piauí para o Mundo 2026 - SEDUC-PI (2026)',
         rec_2: 'Kotlin, Jetpack Compose e Inteligência Artificial'
      },
      en: {
         description: 'Software Engineer | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         og_title: 'Douglaz Silva - Software Engineer',
         og_description: 'Software Engineer | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         intro: 'Software Engineer | Java & Kotlin | Backend, Full Stack & Mobile | Android | Spring Boot | Angular.',
         about: 'Software engineer with experience designing and delivering robust applications across Backend, Web and Mobile. I have worked on scalable microservices, modernizing system architectures and building native and cross-platform ecosystems.',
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
         proj_aid_desc: 'Software development studio',
         sub_web: 'Web',
         sub_mobile: 'Mobile',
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
         rec_1: 'Faculty Advisor of the finalist team - Programa Do Piauí para o Mundo 2026 - SEDUC-PI (2026)',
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
