export type LinkedInRecommendation = {
  id: string
  name: string
  role: string
  relationship: string
  text: string
  photoUrl?: string
  linkedinUrl?: string
}

export const linkedinRecommendations: LinkedInRecommendation[] = [
  {
    id: 'nicolas-rivas',
    name: 'Nicolás Rivas',
    role: 'Infrastructure Administrator | Windows Server | Microsoft 365 | Hyper-V | Azure | IT Infrastructure Specialist',
    relationship: 'Alumno de Esteban.',
    text: 'Recientemente tuve el placer y el privilegio de tomar un curso de Azure Administrator de Microsoft (AZ-104) con Esteban. Dos meses enteros disfrutando muchísmo de sus clases, sus explicaciones, su pasión por el tema. Aprendí un montón en todo este tramo pero lo mejor fué toparme con gente como él que le pone la mejor a cada clase, que aguantó y respondió cada pregunta por zonza que fuera y nos compartió las herramientas para estar mejor parados ante un escenario laboral real o una certificación. Un lujazo de experiencia y un tipazo en mis libros. Gracias por todo, Esteban!',
  },
  {
    id: 'maria-fernanda-iniguez',
    name: 'Maria Fernanda Iñiguez',
    role: 'Gerente general IT College | Empresa Líder en capacitación oficial AWS, Microsoft, Nutanix, Fortinet, Vmware, Cisco, Citrix | Impulsamos la adopción de IA.',
    relationship: 'Trabajó con Esteban en el mismo equipo.',
    text: `Tengo el placer de trabajar con Esteban Calabria como instructor oficial de Microsoft (MCT), y realmente destaco su nivel de preparación académica y su profundo conocimiento en cada uno de los temas que aborda.

Lo que más lo diferencia es el entusiasmo con el que comparte su conocimiento: cada clase refleja la pasión que siente por lo que hace, logrando transmitir esa energía a todos sus alumnos y generando un entorno de aprendizaje motivador e inspirador.

Además, Esteban combina su excelencia técnica con una gran calidez humana, lo que hace que trabajar con él sea no solo fácil, sino también un verdadero gusto.

Sin duda, es un profesional que deja huella en cada persona con la que interactúa. ¡Un placer coincidir y trabajar juntos!`,
  },
  {
    id: 'maria-delfina-lourenco-da-cunha',
    name: 'María Delfina Lourenço da Cunha',
    role: 'People & Culture | Talent Development | Employee Experience | HRBP | Talent Management | Organizational Development',
    relationship: 'Trabajó con Esteban en el mismo equipo.',
    text: 'Trabaje junto a Esteban en Nybble Group quien fue nuestro proveedor en términos de cursos de capacitación en distintas temáticas. Recomiendo a Esteban por lo didáctico que es a la hora de enseñar y transmitir todo el gran conocimiento que tiene en Tecnología.',
  },
  {
    id: 'santiago-laplume',
    name: 'Santiago Laplume',
    role: 'RPA & Automation Manager | Experto en IA + Robotic Process Automation | Consultor de Transformación Digital',
    relationship: 'Alumno de Esteban.',
    text: `Esteban fue mi profesor en las materias trabajo de campo y trabajo de diploma de la carrera de ingeniería en Sistemas.

Me ha demostrado un enorme compromiso con los alumnos y sobre todo demostró su amplio conocimiento y experiencia. Siempre ha encontrado la forma de explicar cada uno de los temas de manera excepcional.

Gracias al "mentoring" de Esteban he podido realizar mis proyectos con tecnología .NET y SQL de manera profesional, proyectos terminados que hoy estan en uso.`,
  },
  {
    id: 'daniel-alvarez',
    name: 'Daniel Alvarez',
    role: 'Arquitecto, Desarrollador y Devop .NET',
    relationship: 'Supervisaba directamente a Esteban.',
    text: `Tuve el placer de trabajar junto a Esteban y realmente llegué a conocerlo bien, como persona y como desarrollador.

Es una muy buena persona, buen compañero, siempre predispuesto a ayudar a los demás y a enseñar lo que sabe para ayudar al equipo con el cual trabaja.

Como profesional es excelente, con muchos conocimientos sobre lenguajes de programación, patrones de diseño y conocimientos en general sobre desarrollo.

Cuando estaba trabajando con él estaba dedicado a la creación de un framework de persistencia de objetos, es cual se estaba desarrollando en Delphi, lenguaje que él domina a la perfección.`,
  },
  {
    id: 'agustin-villafane',
    name: 'Agustín Villafañe',
    role: 'Software Developer Engineer | Java Backend Developer | Ingeniero en informática',
    relationship: 'Trabajó con Esteban en distintas empresas.',
    text: 'Esteban trabaja bien, sus aplicaciones respetan patrones de diseño conocidos en el mercado y están bien documentadas. Tiene conocimiento experto de la programación orientada a objetos y domina varios lenguajes de programación, entre ellos Visual C# y Delphi. Como analista ha relevado con precisión e implementado software con un gran nivel de calidad, y tiene talento como vendedor. En los trabajos prácticos que hice con él, siempre nos sacamos buena nota, él siempre atento a los aspectos de diseño y presentación para que estén acordes a las especificaciones y con abundantes pruebas para eliminar los defectos.',
  },
]
