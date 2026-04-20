import 'dotenv/config';
import { query } from './db';

async function migrate() {
  console.log('🚀 Iniciando migración...');

  // ============================================================
  // 1. CREAR TABLAS
  // ============================================================
  await query(`CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(500) NOT NULL,
    link VARCHAR(500) DEFAULT '',
    technologies JSON NOT NULL DEFAULT '[]',
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )`);

  await query(`CREATE TABLE IF NOT EXISTS skill_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
  )`);

  await query(`CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    icon VARCHAR(255) NOT NULL,
    level ENUM('Advanced', 'Intermediate', 'Beginner') NOT NULL,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (category_id) REFERENCES skill_categories(id) ON DELETE CASCADE
  )`);

  await query(`CREATE TABLE IF NOT EXISTS education (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    institution VARCHAR(255) NOT NULL,
    duration VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    certificate_link VARCHAR(500) DEFAULT '',
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
  )`);

  await query(`CREATE TABLE IF NOT EXISTS certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    institution VARCHAR(255) NOT NULL,
    duration VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    link VARCHAR(500) DEFAULT '',
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
  )`);

  await query(`CREATE TABLE IF NOT EXISTS about_content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    paragraph_index INT NOT NULL,
    content TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
  )`);

  await query(`CREATE TABLE IF NOT EXISTS admin_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    token_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE
  )`);

  console.log('✅ Tablas creadas');

  // ============================================================
  // 2. SEED: PROYECTOS
  // ============================================================
  const projects = [
    {
      title: 'Bitacora',
      description: 'Sistema de registro y gestión de análisis para clientes. Este sistema fue diseñado para reemplazar un proceso manual en el cual los analistas registraban información en hojas de cálculo. Ahora, con esta bitácora web, los analistas pueden gestionar de manera centralizada la información de los clientes, realizar análisis, asignar fechas, agregar comentarios detallados y registrar observaciones para determinar si un cliente necesita una orden de servicio. Además, la herramienta facilita la asignación de clientes a los analistas, permitiéndoles un acceso organizado y eficiente a los casos que deben trabajar.',
      image: '/Bitacora2.png',
      link: '',
      technologies: JSON.stringify([{ name: 'Java', icon: 'fab fa-java' }, { name: 'Spring Boot', icon: 'fab fa-java' }]),
      display_order: 1,
    },
    {
      title: 'Money Manager',
      description: 'Sistema de control financiero personal diseñado para llevar un registro manual de las cuentas bancarias. Este sistema permite visualizar de manera clara cuánto se gasta y en qué se gasta, ayudando a identificar patrones de consumo y optimizar la gestión del dinero. Incluye gráficas interactivas que proporcionan una representación visual del flujo de ingresos y gastos, facilitando la toma de decisiones financieras informadas.',
      image: '/money_manager.png',
      link: 'https://moneyapp.edwarhercules.site/',
      technologies: JSON.stringify([{ name: 'Java', icon: 'fab fa-java' }, { name: 'Spring Boot', icon: 'fab fa-java' }, { name: 'React', icon: 'fab fa-react' }]),
      display_order: 2,
    },
    {
      title: 'Energy Project',
      description: 'Sistema de gestión de proyectos energéticos diseñado para proporcionar un control completo sobre los proyectos de un usuario. Cada proyecto incluye puntos geográficos específicos, estructuras eléctricas asociadas a estos puntos, y un detallado inventario de materiales utilizados en cada estructura. Además, permite calcular y visualizar la cantidad de materiales tanto por estructura como por punto geográfico y a nivel global del proyecto.',
      image: '/energy_project.png',
      link: 'https://energyapp.edwarhercules.site/',
      technologies: JSON.stringify([{ name: 'Java', icon: 'fab fa-java' }, { name: 'Spring Boot', icon: 'fab fa-java' }, { name: 'React', icon: 'fab fa-react' }]),
      display_order: 3,
    },
    {
      title: 'Bot',
      description: 'Bot automatizado desarrollado en Python para integrarse con Telegram, diseñado para responder consultas de los usuarios de manera rápida y eficiente. Incluye un conjunto de consultas predeterminadas que cubren las necesidades más comunes, además de proporcionar asistencia a los técnicos durante sus visitas en campo.',
      image: '/Bot.png',
      link: 'https://github.com/EdwarHercules/bots_telegram',
      technologies: JSON.stringify([{ name: 'Python', icon: 'fab fa-python' }]),
      display_order: 4,
    },
    {
      title: 'Encriptador',
      description: 'Encriptador de texto - Alura Latam',
      image: '/Codificador.png',
      link: 'https://github.com/EdwarHercules/Encriptador-Alura',
      technologies: JSON.stringify([{ name: 'JavaScript', icon: 'fab fa-js' }]),
      display_order: 5,
    },
    {
      title: 'Convertidor',
      description: 'Convertidor de moneda - Alura Latam',
      image: '/Conversor.png',
      link: 'https://github.com/EdwarHercules/Challenge-Conversor-Oracle-ONE',
      technologies: JSON.stringify([{ name: 'Java', icon: 'fab fa-java' }, { name: 'Spring Boot', icon: 'fab fa-java' }]),
      display_order: 6,
    },
    {
      title: 'Hotel',
      description: 'Sistema de reservación - Alura Latam',
      image: '/Hotel.jpg',
      link: 'https://github.com/EdwarHercules/challenge-one-alura-hotel-latam',
      technologies: JSON.stringify([{ name: 'Java', icon: 'fab fa-java' }, { name: 'Spring Boot', icon: 'fab fa-java' }]),
      display_order: 7,
    },
    {
      title: 'Extractor de información',
      description: 'Sistema de pipelines desarrollado en Python para extraer información diaria de perfiles de carga y almacenar los datos en una base de datos MySQL. Este extractor es fundamental para la recopilación y organización de datos que permiten realizar análisis detallados de perfiles de carga y potencia, facilitando la toma de decisiones basadas en patrones energéticos.',
      image: '/Extractor.jpg',
      link: '',
      technologies: JSON.stringify([{ name: 'Python', icon: 'fab fa-python' }]),
      display_order: 8,
    },
    {
      title: 'Migración a Google Cloud',
      description: 'Proyecto de migración de servicios y bases de datos a Google Cloud Platform (GCP). El proceso incluyó la transferencia de aplicaciones y datos a la infraestructura en la nube de Google, la implementación de contenedores con Docker, y la reestructuración tecnológica del área para optimizar recursos y mejorar el desempeño.',
      image: '/GoogleCloudMigration.png',
      link: '',
      technologies: JSON.stringify([{ name: 'Google Cloud', icon: 'fab fa-google' }, { name: 'Docker', icon: 'fab fa-docker' }]),
      display_order: 9,
    },
    {
      title: 'Deployments con Docker',
      description: 'Experiencia en la implementación y despliegue de aplicaciones utilizando Docker. Realicé deployments eficientes de plataformas como Grafana, Nextcloud y Airflow, aprovechando las ventajas de los contenedores para garantizar entornos consistentes, escalabilidad y simplicidad en la gestión de servicios.',
      image: '/DockerDeployments.png',
      link: '',
      technologies: JSON.stringify([{ name: 'Docker', icon: 'fab fa-docker' }, { name: 'Grafana', icon: 'fas fa-chart-bar' }, { name: 'Nextcloud', icon: 'fas fa-cloud' }, { name: 'Airflow', icon: 'fas fa-cogs' }]),
      display_order: 10,
    },
  ];

  for (const p of projects) {
    await query(
      `INSERT IGNORE INTO projects (title, description, image, link, technologies, display_order)
       SELECT ?, ?, ?, ?, ?, ? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = ?)`,
      [p.title, p.description, p.image, p.link, p.technologies, p.display_order, p.title]
    );
  }
  console.log('✅ Proyectos insertados');

  // ============================================================
  // 3. SEED: SKILL CATEGORIES + SKILLS
  // ============================================================
  const skillsData = [
    {
      category: 'Programming Languages', display_order: 1,
      skills: [
        { name: 'Python', icon: 'fa-brands fa-python', level: 'Advanced', display_order: 1 },
        { name: 'Java', icon: 'fa-brands fa-java', level: 'Advanced', display_order: 2 },
        { name: 'JavaScript', icon: 'fa-brands fa-js', level: 'Intermediate', display_order: 3 },
        { name: 'SQL', icon: 'fa-solid fa-database', level: 'Advanced', display_order: 4 },
        { name: 'HTML', icon: 'fa-brands fa-html5', level: 'Advanced', display_order: 5 },
        { name: 'CSS', icon: 'fa-brands fa-css3-alt', level: 'Advanced', display_order: 6 },
      ],
    },
    {
      category: 'Frameworks & Libraries', display_order: 2,
      skills: [
        { name: 'Spring Boot', icon: 'fa-brands fa-java', level: 'Advanced', display_order: 1 },
        { name: 'React', icon: 'fa-brands fa-react', level: 'Intermediate', display_order: 2 },
        { name: 'FastAPI', icon: 'fa-brands fa-python', level: 'Intermediate', display_order: 3 },
        { name: 'Next.js', icon: 'fa-brands fa-react', level: 'Intermediate', display_order: 4 },
        { name: 'Django', icon: 'fa-brands fa-python', level: 'Beginner', display_order: 5 },
      ],
    },
    {
      category: 'Databases', display_order: 3,
      skills: [
        { name: 'MySQL', icon: 'fa-solid fa-database', level: 'Advanced', display_order: 1 },
        { name: 'MSSQL', icon: 'fa-solid fa-database', level: 'Intermediate', display_order: 2 },
        { name: 'MongoDB', icon: 'fa-solid fa-database', level: 'Beginner', display_order: 3 },
        { name: 'PostgreSQL', icon: 'fa-solid fa-database', level: 'Intermediate', display_order: 4 },
        { name: 'SQLite', icon: 'fa-solid fa-database', level: 'Intermediate', display_order: 5 },
        { name: 'Google Cloud', icon: 'fa-brands fa-google', level: 'Intermediate', display_order: 6 },
      ],
    },
    {
      category: 'Tools & Platforms', display_order: 4,
      skills: [
        { name: 'Docker', icon: 'fa-brands fa-docker', level: 'Advanced', display_order: 1 },
        { name: 'Docker Compose', icon: 'fa-brands fa-docker', level: 'Advanced', display_order: 2 },
        { name: 'Linux', icon: 'fa-solid fa-linux', level: 'Intermediate', display_order: 3 },
        { name: 'Windows', icon: 'fa-brands fa-windows', level: 'Advanced', display_order: 4 },
      ],
    },
    {
      category: 'Version Control & Monitoring', display_order: 5,
      skills: [
        { name: 'GitHub', icon: 'fa-brands fa-github', level: 'Advanced', display_order: 1 },
        { name: 'GitLab', icon: 'fa-brands fa-gitlab', level: 'Intermediate', display_order: 2 },
        { name: 'Git', icon: 'fa-brands fa-git', level: 'Advanced', display_order: 3 },
        { name: 'Grafana', icon: 'fa-brands fa-grafana', level: 'Intermediate', display_order: 4 },
        { name: 'Power BI', icon: 'fa-brands fa-microsoft', level: 'Intermediate', display_order: 5 },
      ],
    },
    {
      category: 'Networking & Automation', display_order: 6,
      skills: [
        { name: 'VPN', icon: 'fa-solid fa-network-wired', level: 'Intermediate', display_order: 1 },
        { name: 'Proxies', icon: 'fa-solid fa-server', level: 'Intermediate', display_order: 2 },
        { name: 'Apache Airflow', icon: 'fa-solid fa-plug', level: 'Advanced', display_order: 3 },
        { name: 'IP Management', icon: 'fa-solid fa-plug', level: 'Intermediate', display_order: 4 },
        { name: 'NGINX', icon: 'fa-brands fa-github', level: 'Intermediate', display_order: 5 },
      ],
    },
    {
      category: 'Electrical Engineering Skills', display_order: 7,
      skills: [
        { name: 'Circuit Design', icon: 'fa-solid fa-plug', level: 'Advanced', display_order: 1 },
        { name: 'Power Systems', icon: 'fa-solid fa-bolt', level: 'Intermediate', display_order: 2 },
        { name: 'Control Systems', icon: 'fa-solid fa-cogs', level: 'Intermediate', display_order: 3 },
        { name: 'Microcontrollers', icon: 'fa-solid fa-microchip', level: 'Advanced', display_order: 4 },
        { name: 'Electromagnetic Fields', icon: 'fa-solid fa-bolt', level: 'Beginner', display_order: 5 },
        { name: 'AutoCAD', icon: 'fa-solid fa-drafting-compass', level: 'Intermediate', display_order: 6 },
        { name: 'CadeSimu', icon: 'fa-solid fa-cogs', level: 'Advanced', display_order: 7 },
        { name: 'Logo', icon: 'fa-solid fa-cogs', level: 'Advanced', display_order: 8 },
      ],
    },
  ];

  for (const cat of skillsData) {
    const existing = await query('SELECT id FROM skill_categories WHERE name = ?', [cat.category]) as { id: number }[];
    let categoryId: number;
    if (existing.length > 0) {
      categoryId = existing[0].id;
    } else {
      const result = await query(
        'INSERT INTO skill_categories (name, display_order) VALUES (?, ?)',
        [cat.category, cat.display_order]
      ) as { insertId: number };
      categoryId = result.insertId;
    }

    for (const skill of cat.skills) {
      await query(
        `INSERT INTO skills (category_id, name, icon, level, display_order)
         SELECT ?, ?, ?, ?, ? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM skills WHERE category_id = ? AND name = ?)`,
        [categoryId, skill.name, skill.icon, skill.level, skill.display_order, categoryId, skill.name]
      );
    }
  }
  console.log('✅ Skills insertados');

  // ============================================================
  // 4. SEED: EDUCACIÓN
  // ============================================================
  const educationData = [
    {
      title: 'Ingeniería Eléctrica',
      institution: 'Universidad Nacional Autónoma de Honduras',
      duration: 'Enero 2017 - Noviembre 2022',
      description: 'Ingeniero eléctrico orientado al área de potencias y electrónica.',
      certificate_link: '/pdf/titulo-universitario.pdf',
      display_order: 1,
    },
    {
      title: 'Bachiller Técnico Profesional en Electrónica',
      institution: 'Centro Técnico Hondureño Alemán',
      duration: 'Enero 2011 - Diciembre 2016',
      description: 'Conocimientos en hidráulica, telecomunicaciones, electrónica digital, y reparaciones.',
      certificate_link: '/pdf/titulo-btp-electronica.pdf',
      display_order: 2,
    },
  ];

  for (const ed of educationData) {
    await query(
      `INSERT INTO education (title, institution, duration, description, certificate_link, display_order)
       SELECT ?, ?, ?, ?, ?, ? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM education WHERE title = ? AND institution = ?)`,
      [ed.title, ed.institution, ed.duration, ed.description, ed.certificate_link, ed.display_order, ed.title, ed.institution]
    );
  }
  console.log('✅ Educación insertada');

  // ============================================================
  // 5. SEED: CERTIFICADOS
  // ============================================================
  const certificatesData = [
    { title: 'Programa ONE de Oracle - Principiante en Programación G5', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '10 cursos de capacitación con una carga de trabajo estimada de 75 horas.', link: '/pdf/Principiante-en-Programacion-G5.pdf', display_order: 1 },
    { title: 'Desarrollo Personal G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '4 cursos de capacitación con una carga de trabajo estimada de 35 horas.', link: '/pdf/DESARROLLO-PERSONAL.pdf', display_order: 2 },
    { title: 'Java Orientado a Objetos G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '6 cursos de capacitación con una carga de trabajo estimada de 68 horas.', link: '/pdf/Java-orientado-a-objetos.pdf', display_order: 3 },
    { title: 'Integre Aplicaciones Java con Base de Datos - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '3 cursos de capacitación con una carga de trabajo estimada de 35 horas.', link: '/pdf/INTEGRE-APLICACIONES-JAVA-CON-BASE-DE-DATOS.pdf', display_order: 4 },
    { title: 'Java y Springboot - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '3 cursos de capacitación con una carga de trabajo estimada de 35 horas.', link: '/pdf/JAVA-Y-SPRINGBOOT.pdf', display_order: 5 },
    { title: 'Java y Springboot G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '7 cursos de capacitación con una carga de trabajo estimada de 82 horas.', link: '/pdf/JAVA-Y-SPRINGBOOT-G5.pdf', display_order: 6 },
    { title: 'Business Agility G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '4 cursos de capacitación con una carga de trabajo estimada de 26 horas.', link: '/pdf/BUSINESS-Y-AGILITY.pdf', display_order: 7 },
    { title: 'Emprendimiento - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '5 cursos de capacitación con una carga de trabajo estimada de 45 horas.', link: '/pdf/EMPRENDIMIENTO.pdf', display_order: 8 },
    { title: 'Certificado de Ingles como segunda lengua', institution: 'Sociedad Educacional Internacional Sampedrana', duration: 'Enero 2023 - Julio 2024', description: '8 Modulos de aprendizaje con una duracion de 2 meses cada modulo, 2 horas diarias.', link: '/pdf/Diplomado-ingles.pdf', display_order: 9 },
  ];

  for (const cert of certificatesData) {
    await query(
      `INSERT INTO certificates (title, institution, duration, description, link, display_order)
       SELECT ?, ?, ?, ?, ?, ? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM certificates WHERE title = ?)`,
      [cert.title, cert.institution, cert.duration, cert.description, cert.link, cert.display_order, cert.title]
    );
  }
  console.log('✅ Certificados insertados');

  // ============================================================
  // 6. SEED: ABOUT CONTENT
  // ============================================================
  const aboutParagraphs = [
    {
      paragraph_index: 0,
      content: 'Mi nombre es Edwar Hércules, soy Ingeniero Eléctrico con una formación robusta en programación y análisis de datos. A lo largo de mi carrera, he participado activamente en proyectos de migración a la nube, configuración de servidores web, automatización de flujos de trabajo y análisis de datos energéticos. He desempeñado diversos roles profesionales, incluyendo Analista de Telegestión, Especialista en Telegestión y Contratista en el sector energético, en los cuales he demostrado habilidades avanzadas en tecnologías como Apache Airflow, NGINX, Grafana, y manejo de bases de datos como MySQL y PostgreSQL.',
    },
    {
      paragraph_index: 1,
      content: 'Mi objetivo es continuar mi desarrollo profesional y aplicar mis conocimientos en la creación de soluciones tecnológicas innovadoras, particularmente en el ámbito del desarrollo de sistemas distribuidos, análisis de datos y la administración de entornos en la nube. Me considero una persona altamente detallista, con una gran capacidad para aprender de forma autónoma y liderar equipos multidisciplinarios hacia el éxito en proyectos complejos y desafiantes.',
    },
    {
      paragraph_index: 2,
      content: 'Además de mi formación en Ingeniería Eléctrica, he ampliado mis competencias mediante cursos especializados en desarrollo de software, Machine Learning y nuevas tecnologías como Java, Python, React, y frameworks como Spring Boot y Next.js. Este enfoque multidisciplinario me permite afrontar una amplia gama de proyectos, desde el diseño y desarrollo de APIs REST hasta la automatización de flujos de trabajo complejos y el análisis de grandes volúmenes de datos.',
    },
  ];

  for (const para of aboutParagraphs) {
    await query(
      `INSERT INTO about_content (paragraph_index, content)
       SELECT ?, ? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM about_content WHERE paragraph_index = ?)`,
      [para.paragraph_index, para.content, para.paragraph_index]
    );
  }
  console.log('✅ About content insertado');

  console.log('\n🎉 Migración completada exitosamente!');
  process.exit(0);
}

migrate().catch((err) => {
  console.error('❌ Error en migración:', err);
  process.exit(1);
});
