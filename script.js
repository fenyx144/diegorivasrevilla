/* Minimal i18n + theme toggle (no build tools). */
const I18N = {
  es: {
    "meta.title": "Diego Rivas Revilla — Portafolio",
    "a.skip": "Saltar al contenido",
    "brand.tag": "Matemática · Física · Ciencia · Programación",
    "nav.about": "Perfil",
    "nav.motivation": "Deseos",
    "nav.achievements": "Logros",
    "nav.skills": "Habilidades",
    "nav.exp": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.photos": "Fotos",
    "nav.contact": "Contacto",
    "btn.theme": "Tema",
    "hero.eyebrow": "Portafolio personal",
    "hero.title": "Diego Rivas Revilla — Portafolio",
    "hero.subtitle":
      "Construyo herramientas con programación, disfruto la matemática y la física, y mantengo disciplina con hábitos constantes (como el trote matutino).",
    "chips.math": "Matemática",
    "chips.physics": "Física",
    "chips.thermo": "Termofísica",
    "chips.science": "Ciencia",
    "chips.programming": "Programación",
    "chips.running": "Trote (mañanas)",
    "btn.contact": "Contacto",
    "btn.projects": "Ver proyectos",
    "btn.github": "GitHub",
    "facts.location.label": "Ubicación",
    "facts.languages.label": "Idiomas",
    "facts.languages.value": "Español · Inglés (intermedio) · Ruso (iniciando)",
    "facts.focus.label": "Enfoque",
    "facts.focus.value": "Base sólida + constancia + curiosidad",
    "photo.placeholder.title": "Coloca tu foto aquí",
    "photo.placeholder.sub": "Foto principal (retrato)",
    "support.math": "Matemática y pensamiento abstracto",
    "support.physics": "Física, experimentación y rigor",
    "support.running": "Disciplina: trote por las mañanas",
    "support.note":
      "Nota: las “imágenes de apoyo” son SVG locales (sin internet). Puedes reemplazarlas por fotos descargadas con licencia (y crédito).",
    "about.title": "Perfil",
    "about.subtitle": "Una descripción breve, humana y seria (estilo blog personal).",
    "about.body":
      "Soy una persona curiosa y constante. Disfruto la matemática por su elegancia, la física por su capacidad de explicar la realidad y la programación por convertir ideas en herramientas concretas. Me gusta meditar, contemplar la naturaleza y observar el cielo: esos momentos me recuerdan por qué vale la pena aprender con rigor. Fuera del estudio, me gusta trotar por las mañanas: me ayuda a mantener disciplina y claridad mental.",
    "motivation.title": "Deseos (Ingeniería Nuclear y Termofísica)",
    "motivation.subtitle":
      "Una categoría personal donde explico el “por qué” de mis metas académicas.",
    "motivation.why.title": "Por qué Ingeniería Nuclear",
    "motivation.why.1":
      "Me atrae la física aplicada y su impacto real en energía, medicina y tecnología.",
    "motivation.why.2": "Disfruto el rigor matemático y la resolución de problemas complejos.",
    "motivation.why.3": "Busco una formación exigente donde la disciplina y el método importen.",
    "motivation.russia.title": "Por qué Termofísica",
    "motivation.russia.1":
      "Me interesa entender el calor, la energía y los procesos a nivel físico y aplicado.",
    "motivation.russia.2": "Me gusta conectar teoría (modelos) con fenómenos observables.",
    "motivation.russia.3": "Quiero desarrollar intuición física y herramientas matemáticas sólidas.",
    "motivation.prep.title": "Cómo me preparo",
    "motivation.prep.1":
      "Estudio con rutina: teoría + problemas, y registro de avances semanal.",
    "motivation.prep.2": "Uso programación (Python/C++) para practicar lógica y modelar ideas.",
    "motivation.prep.3":
      "Mantengo disciplina con el trote matutino: energía, enfoque y constancia.",
    "motivation.quote":
      "“Quiero aprender con rigor y aportar con trabajo constante: ciencia, disciplina y propósito.”",
    "motivation.quote.meta": "— Diego Rivas Revilla, Arequipa",
    "motivation.nuclear.short":
      "Me gustaría estudiar la energía nuclear: cómo se produce, cómo se controla de forma segura y cómo puede aportar al desarrollo.",
    "motivation.russia.note":
      "También me gustaría conocer Rusia, su cultura y su historia, y aprender en un entorno académico exigente.",
    "russia.caption.1": "Cultura e historia",
    "russia.caption.2": "Arquitectura y ciudades",
    "russia.caption.3": "Naturaleza y estaciones",
    "achievements.title": "Logros",
    "achievements.subtitle": "Evidencia concreta: rendimiento académico y reconocimientos.",
    "achievements.ucsp.title": "Primer puesto UCSP (2022-02)",
    "achievements.ucsp.desc": "Reconocimiento como mejor alumno del periodo académico 2022-02.",
    "achievements.ucsp.link": "Ver reconocimiento (UCSP)",
    "achievements.art.title": "Concurso “Ari Quepay, Molle”",
    "achievements.art.desc": "Ganador del Concurso de Fotografía e Ilustración “Ari Quepay, Molle”.",
    "achievements.art.link1": "Ver publicación (ilustración)",
    "achievements.art.link2": "Ver premiación (fotos)",
    "achievements.art.1": "Creatividad y composición visual (fotografía/ilustración).",
    "achievements.art.2": "Disciplina para terminar proyectos y presentar resultados.",
    "skills.title": "Habilidades",
    "skills.subtitle": "Tecnologías y fortalezas clave (ajústalo a tu experiencia real).",
    "skills.programming.title": "Programación",
    "skills.programming.cpp": "estructuras, OOP, algoritmos",
    "skills.programming.py": "scripts, análisis, automatización",
    "skills.programming.js": "frontend básico, DOM",
    "skills.programming.php": "backend básico",
    "skills.science.title": "Ciencia",
    "skills.science.math": "Matemática: cálculo, álgebra, resolución de problemas",
    "skills.science.physics": "Física: mecánica, electromagnetismo (ajusta)",
    "skills.science.method": "Método científico: claridad, evidencia, rigor",
    "skills.soft.title": "Fortalezas personales",
    "skills.soft.discipline": "Disciplina y hábitos (trote matutino)",
    "skills.soft.teaching": "Comunicación (experiencia docente)",
    "skills.soft.learning": "Aprendizaje rápido y constancia",
    "exp.title": "Experiencia",
    "exp.subtitle": "Lo más relevante, en 3–5 bullets por rol.",
    "exp.omega.1": "Clases y asesorías en matemática/física (ajusta cursos).",
    "exp.omega.2": "Planificación de sesiones y ejercicios orientados a resultados.",
    "exp.omega.3": "Acompañamiento a estudiantes con distintos niveles.",
    "exp.hopper.1": "Refuerzo académico con enfoque en fundamentos y método.",
    "exp.hopper.2": "Resolución guiada de problemas y evaluación continua.",
    "exp.hopper.3": "Trabajo con metas semanales y seguimiento del progreso.",
    "exp.ffl.title": "Voluntariado — Food for Life",
    "exp.ffl.meta": "Venezuela · 2019–2022",
    "exp.ffl.1": "Servicio comunitario con enfoque en empatía, responsabilidad y trabajo en equipo.",
    "exp.ffl.2": "Participación activa y constancia en actividades coordinadas.",
    "exp.ffl.3": "Aprendizaje práctico de organización, comunicación y apoyo a personas.",
    "projects.title": "Proyectos",
    "projects.subtitle":
      "Selección de trabajos reales (con repositorio). Más proyectos en mi GitHub.",
    "projects.quiz.title": "QuizUnsa — App de entrenamiento (UNSA)",
    "projects.quiz.tag": "Flutter · Firebase",
    "projects.quiz.desc":
      "App móvil para practicar preguntas por áreas (Humanidades, Ciencias y Matemáticas), con revisión de respuestas y explicación.",
    "projects.portal.title": "Portal Academia — Sistema administrativo",
    "projects.portal.tag": "PHP · Bootstrap · jQuery",
    "projects.portal.desc":
      "Sistema web para gestionar cursos, profesores, estudiantes y horarios en academias educativas.",
    "gallery.title": "Fotos",
    "gallery.subtitle":
      "Fotografía como hobby: capturo momentos y naturaleza para admirar el mundo (no profesional).",
    "gallery.caption.1": "Foto casual",
    "gallery.caption.2": "Actividad / voluntariado / naturaleza",
    "gallery.caption.3": "Extra (opcional)",
    "gallery.caption.4": "Naturaleza 1",
    "gallery.caption.5": "Naturaleza 2",
    "gallery.caption.6": "Naturaleza 3",
    "gallery.caption.russia": "Rusia (inspiración)",
    "contact.title": "Contacto",
    "contact.subtitle": "Deja vías simples y profesionales. Evita demasiadas redes.",
    "contact.short": "Gracias por visitar mi portafolio. Si te interesa alguno de mis proyectos, escríbeme.",
    "contact.note":
      "Si quieres, puedo adaptar el texto a un tono más formal (para comité) o más humano (para entrevista), y además pulir la versión en ruso/inglés.",
    "contact.cv.label": "CV (opcional):",
    "contact.cv.value": "agrega un enlace a tu PDF aquí",
    "btn.cv": "Ver CV",
    "footer.top": "Volver arriba",
  },
  en: {
    "meta.title": "Diego Rivas Revilla — Portfolio",
    "a.skip": "Skip to content",
    "brand.tag": "Math · Physics · Science · Programming",
    "nav.about": "About",
    "nav.motivation": "Wishes",
    "nav.achievements": "Achievements",
    "nav.skills": "Skills",
    "nav.exp": "Experience",
    "nav.projects": "Projects",
    "nav.photos": "Photos",
    "nav.contact": "Contact",
    "btn.theme": "Theme",
    "hero.eyebrow": "Personal portfolio",
    "hero.title": "Diego Rivas Revilla — Portfolio",
    "hero.subtitle":
      "I build tools with programming, enjoy math and physics, and keep discipline through consistent habits (like morning runs).",
    "chips.math": "Math",
    "chips.physics": "Physics",
    "chips.thermo": "Thermophysics",
    "chips.science": "Science",
    "chips.programming": "Programming",
    "chips.running": "Morning runs",
    "btn.contact": "Contact",
    "btn.projects": "Projects",
    "btn.github": "GitHub",
    "facts.location.label": "Location",
    "facts.languages.label": "Languages",
    "facts.languages.value": "Spanish · English (intermediate) · Russian (beginner)",
    "facts.focus.label": "Focus",
    "facts.focus.value": "Strong foundations + consistency + curiosity",
    "photo.placeholder.title": "Place your photo here",
    "photo.placeholder.sub": "Main photo (portrait)",
    "support.math": "Math and abstract thinking",
    "support.physics": "Physics, experiments and rigor",
    "support.running": "Discipline: morning running",
    "support.note":
      "Note: the “support images” are local SVGs (offline). You can replace them with downloaded photos under a proper license (and credit).",
    "about.title": "About",
    "about.subtitle": "A short, human, and serious summary (personal blog style).",
    "about.body":
      "I’m curious and consistent. I enjoy math for its elegance, physics for its power to explain reality, and programming for turning ideas into useful tools. I also like meditation, nature contemplation, and looking at the sky—those moments remind me why learning with rigor matters. Outside study, I run in the mornings to stay disciplined and clear-minded.",
    "motivation.title": "Wishes (Nuclear Engineering & Thermophysics)",
    "motivation.subtitle": "A personal category where I explain the “why” behind my academic goals.",
    "motivation.why.title": "Why Nuclear Engineering",
    "motivation.why.1":
      "I’m drawn to applied physics and its real impact in energy, medicine, and technology.",
    "motivation.why.2": "I enjoy mathematical rigor and solving complex problems.",
    "motivation.why.3": "I’m looking for a demanding program where discipline and method matter.",
    "motivation.russia.title": "Why Thermophysics",
    "motivation.russia.1":
      "I want to understand heat, energy, and processes at both the physical and applied levels.",
    "motivation.russia.2": "I like connecting theory (models) with observable phenomena.",
    "motivation.russia.3": "I want to build strong physical intuition and solid mathematical tools.",
    "motivation.prep.title": "How I prepare",
    "motivation.prep.1": "I study with routine: theory + problems, and weekly progress tracking.",
    "motivation.prep.2": "I use programming (Python/C++) to practice logic and model ideas.",
    "motivation.prep.3":
      "I keep discipline with morning runs: energy, focus, and consistency.",
    "motivation.quote":
      "“I want to learn with rigor and contribute through consistent work: science, discipline, and purpose.”",
    "motivation.quote.meta": "— Diego Rivas Revilla, Arequipa",
    "motivation.nuclear.short":
      "I’d like to study nuclear energy: how it is produced, how it is controlled safely, and how it can contribute to development.",
    "motivation.russia.note":
      "I’d also like to discover Russia—its culture and history—and learn in a demanding academic environment.",
    "russia.caption.1": "Culture & history",
    "russia.caption.2": "Architecture & cities",
    "russia.caption.3": "Nature & seasons",
    "achievements.title": "Achievements",
    "achievements.subtitle": "Concrete evidence: academic performance and recognitions.",
    "achievements.ucsp.title": "UCSP — 1st place (2022-02)",
    "achievements.ucsp.desc": "Recognition as top student of the 2022-02 academic period.",
    "achievements.ucsp.link": "View recognition (UCSP)",
    "achievements.art.title": "“Ari Quepay, Molle” contest",
    "achievements.art.desc": "Winner of the “Ari Quepay, Molle” Photography & Illustration Contest.",
    "achievements.art.link1": "View post (illustration)",
    "achievements.art.link2": "View award photos",
    "achievements.art.1": "Creativity and visual composition (photo/illustration).",
    "achievements.art.2": "Discipline to finish projects and present results.",
    "skills.title": "Skills",
    "skills.subtitle": "Core technologies and strengths (adapt to your real experience).",
    "skills.programming.title": "Programming",
    "skills.programming.cpp": "data structures, OOP, algorithms",
    "skills.programming.py": "scripts, analysis, automation",
    "skills.programming.js": "basic frontend, DOM",
    "skills.programming.php": "basic backend",
    "skills.science.title": "Science",
    "skills.science.math": "Math: calculus, algebra, problem-solving",
    "skills.science.physics": "Physics: mechanics, electromagnetism (edit)",
    "skills.science.method": "Scientific method: clarity, evidence, rigor",
    "skills.soft.title": "Strengths",
    "skills.soft.discipline": "Discipline and habits (morning runs)",
    "skills.soft.teaching": "Communication (teaching experience)",
    "skills.soft.learning": "Fast learning and consistency",
    "exp.title": "Experience",
    "exp.subtitle": "Only what matters most, 3–5 bullets per role.",
    "exp.omega.1": "Teaching and tutoring math/physics (edit courses).",
    "exp.omega.2": "Planning sessions and result-focused exercises.",
    "exp.omega.3": "Supporting students with different levels.",
    "exp.hopper.1": "Academic reinforcement focused on fundamentals and method.",
    "exp.hopper.2": "Guided problem-solving and continuous evaluation.",
    "exp.hopper.3": "Weekly goals and progress tracking.",
    "exp.ffl.title": "Volunteering — Food for Life",
    "exp.ffl.meta": "Venezuela · 2019–2022",
    "exp.ffl.1": "Community service focused on empathy, responsibility, and teamwork.",
    "exp.ffl.2": "Active participation and consistency in coordinated activities.",
    "exp.ffl.3": "Hands-on learning in organization, communication, and supporting people.",
    "projects.title": "Projects",
    "projects.subtitle": "A selection of real work (with repository). More projects on my GitHub.",
    "projects.quiz.title": "QuizUnsa — Training app (UNSA)",
    "projects.quiz.tag": "Flutter · Firebase",
    "projects.quiz.desc":
      "Mobile app to practice questions by area (Humanities, Science and Math), with answer review and explanation.",
    "projects.portal.title": "Portal Academia — Admin system",
    "projects.portal.tag": "PHP · Bootstrap · jQuery",
    "projects.portal.desc":
      "Web system to manage courses, teachers, students, and schedules for educational academies.",
    "gallery.title": "Photos",
    "gallery.subtitle":
      "Photography as a hobby: I capture moments and nature to admire the world (not professional).",
    "gallery.caption.1": "Casual photo",
    "gallery.caption.2": "Activity / volunteering / nature",
    "gallery.caption.3": "Extra (optional)",
    "gallery.caption.4": "Nature 1",
    "gallery.caption.5": "Nature 2",
    "gallery.caption.6": "Nature 3",
    "gallery.caption.russia": "Russia (inspiration)",
    "contact.title": "Contact",
    "contact.subtitle": "Keep it simple and professional. Avoid too many social links.",
    "contact.short": "Thanks for visiting my portfolio. If you’re interested in any project, feel free to message me.",
    "contact.note": "If you want, I can rewrite the copy for a formal committee tone or an interview tone.",
    "contact.cv.label": "CV (optional):",
    "contact.cv.value": "add your PDF link here",
    "btn.cv": "View CV",
    "footer.top": "Back to top",
  },
  ru: {
    "meta.title": "Diego Rivas Revilla — Портфолио",
    "a.skip": "Перейти к содержанию",
    "brand.tag": "Математика · Физика · Наука · Программирование",
    "nav.about": "О себе",
    "nav.motivation": "Желания",
    "nav.achievements": "Достижения",
    "nav.skills": "Навыки",
    "nav.exp": "Опыт",
    "nav.projects": "Проекты",
    "nav.photos": "Фото",
    "nav.contact": "Контакты",
    "btn.theme": "Тема",
    "hero.eyebrow": "Личное портфолио",
    "hero.title": "Diego Rivas Revilla — Портфолио",
    "hero.subtitle":
      "Я создаю инструменты с помощью программирования, люблю математику и физику и поддерживаю дисциплину регулярными привычками (например, утренним бегом).",
    "chips.math": "Математика",
    "chips.physics": "Физика",
    "chips.thermo": "Термoфизика",
    "chips.science": "Наука",
    "chips.programming": "Программирование",
    "chips.running": "Утренние пробежки",
    "btn.contact": "Контакты",
    "btn.projects": "Проекты",
    "btn.github": "GitHub",
    "facts.location.label": "Локация",
    "facts.languages.label": "Языки",
    "facts.languages.value": "Испанский · Английский (средний) · Русский (начальный)",
    "facts.focus.label": "Фокус",
    "facts.focus.value": "Сильная база + регулярность + любознательность",
    "photo.placeholder.title": "Добавьте фото здесь",
    "photo.placeholder.sub": "Главное фото (портрет)",
    "support.math": "Математика и абстрактное мышление",
    "support.physics": "Физика, эксперименты и строгость",
    "support.running": "Дисциплина: утренние пробежки",
    "support.note":
      "Примечание: «изображения поддержки» — локальные SVG (офлайн). Вы можете заменить их скачанными фото по лицензии (и с указанием авторства).",
    "about.title": "О себе",
    "about.subtitle": "Коротко, по‑человечески и серьёзно (в стиле личного блога).",
    "about.body":
      "Я любознательный и последовательный человек. Мне нравится математика за её элегантность, физика — за способность объяснять реальность, а программирование — за превращение идей в полезные инструменты. Мне также нравится медитация, созерцание природы и наблюдение за небом — это напоминает мне, почему важно учиться строго. Вне учёбы я бегаю по утрам: это помогает сохранять дисциплину и ясность.",
    "motivation.title": "Желания (Ядерная инженерия и термофизика)",
    "motivation.subtitle": "Личная категория, где я объясняю «почему» моих академических целей.",
    "motivation.why.title": "Почему ядерная инженерия",
    "motivation.why.1":
      "Меня привлекает прикладная физика и её реальное влияние: энергия, медицина, технологии.",
    "motivation.why.2": "Мне нравится математическая строгость и решение сложных задач.",
    "motivation.why.3": "Я ищу требовательную программу, где важны дисциплина и метод.",
    "motivation.russia.title": "Почему термофизика",
    "motivation.russia.1":
      "Мне интересно понимать тепло, энергию и процессы на физическом и прикладном уровне.",
    "motivation.russia.2": "Мне нравится связывать теорию (модели) с наблюдаемыми явлениями.",
    "motivation.russia.3": "Я хочу развивать физическую интуицию и сильные математические инструменты.",
    "motivation.prep.title": "Как я готовлюсь",
    "motivation.prep.1":
      "Я учусь по режиму: теория + задачи, и еженедельно фиксирую прогресс.",
    "motivation.prep.2":
      "Я использую программирование (Python/C++) для тренировки логики и моделирования идей.",
    "motivation.prep.3":
      "Я поддерживаю дисциплину утренним бегом: энергия, фокус и регулярность.",
    "motivation.quote":
      "«Я хочу учиться строго и приносить пользу постоянным трудом: наука, дисциплина и цель.»",
    "motivation.quote.meta": "— Diego Rivas Revilla, Арекипа",
    "motivation.nuclear.short":
      "Я хотел бы изучать ядерную энергетику: как она производится, как безопасно контролируется и как может помогать развитию.",
    "motivation.russia.note":
      "Мне также хотелось бы познакомиться с Россией, её культурой и историей, и учиться в требовательной академической среде.",
    "russia.caption.1": "Культура и история",
    "russia.caption.2": "Архитектура и города",
    "russia.caption.3": "Природа и сезоны",
    "achievements.title": "Достижения",
    "achievements.subtitle": "Конкретные факты: успеваемость и признания.",
    "achievements.ucsp.title": "UCSP — 1‑е место (2022-02)",
    "achievements.ucsp.desc": "Признание как лучший студент академического периода 2022-02.",
    "achievements.ucsp.link": "Посмотреть признание (UCSP)",
    "achievements.art.title": "Конкурс «Ari Quepay, Molle»",
    "achievements.art.desc": "Победитель конкурса фотографии и иллюстрации «Ari Quepay, Molle».",
    "achievements.art.link1": "Открыть публикацию (иллюстрация)",
    "achievements.art.link2": "Открыть фото награждения",
    "achievements.art.1": "Креативность и визуальная композиция (фото/иллюстрация).",
    "achievements.art.2": "Дисциплина: доводить проекты до результата и представлять итог.",
    "skills.title": "Навыки",
    "skills.subtitle": "Ключевые технологии и сильные стороны (адаптируйте под себя).",
    "skills.programming.title": "Программирование",
    "skills.programming.cpp": "структуры данных, ООП, алгоритмы",
    "skills.programming.py": "скрипты, анализ, автоматизация",
    "skills.programming.js": "базовый фронтенд, DOM",
    "skills.programming.php": "базовый бэкенд",
    "skills.science.title": "Наука",
    "skills.science.math": "Математика: матанализ, алгебра, решение задач",
    "skills.science.physics": "Физика: механика, электромагнетизм (измените)",
    "skills.science.method": "Научный метод: ясность, доказательность, строгость",
    "skills.soft.title": "Сильные стороны",
    "skills.soft.discipline": "Дисциплина и привычки (утренний бег)",
    "skills.soft.teaching": "Коммуникация (опыт преподавания)",
    "skills.soft.learning": "Быстрое обучение и регулярность",
    "exp.title": "Опыт",
    "exp.subtitle": "Только самое важное, 3–5 пунктов на роль.",
    "exp.omega.1": "Преподавание и консультации по математике/физике (уточните курсы).",
    "exp.omega.2": "Планирование занятий и задач с ориентацией на результат.",
    "exp.omega.3": "Поддержка студентов с разным уровнем подготовки.",
    "exp.hopper.1": "Укрепление базы с упором на фундамент и метод.",
    "exp.hopper.2": "Решение задач с сопровождением и регулярной оценкой.",
    "exp.hopper.3": "Недельные цели и отслеживание прогресса.",
    "exp.ffl.title": "Волонтёрство — Food for Life",
    "exp.ffl.meta": "Венесуэла · 2019–2022",
    "exp.ffl.1": "Социальная помощь с акцентом на эмпатию, ответственность и командную работу.",
    "exp.ffl.2": "Активное участие и регулярность в скоординированных мероприятиях.",
    "exp.ffl.3": "Практический опыт: организация, коммуникация и поддержка людей.",
    "projects.title": "Проекты",
    "projects.subtitle": "Выборка реальных работ (с репозиторием). Больше проектов — на GitHub.",
    "projects.quiz.title": "QuizUnsa — приложение для подготовки (UNSA)",
    "projects.quiz.tag": "Flutter · Firebase",
    "projects.quiz.desc":
      "Мобильное приложение для практики вопросов по направлениям (гуманитарные, естественные науки и математика) с проверкой ответов и объяснениями.",
    "projects.portal.title": "Portal Academia — административная система",
    "projects.portal.tag": "PHP · Bootstrap · jQuery",
    "projects.portal.desc":
      "Веб‑система для управления курсами, преподавателями, студентами и расписанием в учебных академиях.",
    "gallery.title": "Фото",
    "gallery.subtitle":
      "Фотография как хобби: снимаю моменты и природу, чтобы любоваться миром (не профессионально).",
    "gallery.caption.1": "Повседневное фото",
    "gallery.caption.2": "Занятие / волонтёрство / природа",
    "gallery.caption.3": "Дополнительно (опционально)",
    "gallery.caption.4": "Природа 1",
    "gallery.caption.5": "Природа 2",
    "gallery.caption.6": "Природа 3",
    "gallery.caption.russia": "Россия (вдохновение)",
    "contact.title": "Контакты",
    "contact.subtitle": "Коротко и профессионально. Не добавляйте слишком много соцсетей.",
    "contact.short": "Спасибо, что посмотрели моё портфолио. Если вас заинтересовал проект — напишите мне.",
    "contact.note":
      "Если хотите, я могу переписать текст более формально (для комиссии) или более дружелюбно (для интервью), и вычитать русский/английский.",
    "contact.cv.label": "CV (опционально):",
    "contact.cv.value": "добавьте ссылку на PDF здесь",
    "btn.cv": "Открыть CV",
    "footer.top": "Наверх",
  },
};

function applyTranslations(lang) {
  const dict = I18N[lang] || I18N.es;
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    const val = dict[key];
    if (typeof val === "string") el.textContent = val;
  }
}

function setActiveLang(lang) {
  localStorage.setItem("lang", lang);
  for (const btn of document.querySelectorAll("[data-lang]")) {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
  }
  applyTranslations(lang);
}

function initLang() {
  const saved = localStorage.getItem("lang");
  const browser = (navigator.language || "es").slice(0, 2).toLowerCase();
  const lang = saved || (I18N[browser] ? browser : "es");
  setActiveLang(lang);
}

function setTheme(theme) {
  if (!theme) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("theme");
    return;
  }
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") setTheme(saved);
}

function initActiveSection() {
  const links = Array.from(document.querySelectorAll(".nav__link[href^='#']"));
  if (!links.length) return;

  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;

  const setActiveById = (id) => {
    for (const a of links) {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
    }
  };

  const obs = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setActiveById(visible.target.id);
    },
    { root: null, threshold: [0.15, 0.35, 0.55], rootMargin: "-18% 0px -70% 0px" },
  );

  for (const s of sections) obs.observe(s);
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-lang]");
  if (btn) setActiveLang(btn.getAttribute("data-lang"));

  const themeBtn = e.target.closest("[data-theme-toggle]");
  if (themeBtn) {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "light" ? "dark" : "light");
  }
});

initTheme();
initLang();
initActiveSection();

