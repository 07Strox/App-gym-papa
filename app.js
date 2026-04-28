// ============================================================
// FitTrack — Rutina de Ejercicios Personalizada
// Usuario: 54 años, masculino, 1.73m, Apple Watch
// ============================================================

// ==================== DATOS ====================

const TABS = [
  { id: 'dashboard', label: 'Inicio', icon: 'fa-house', color: 'gray' },
  { id: 'day1', label: 'Día 1 · Push', icon: 'fa-angles-up', color: 'blue' },
  { id: 'day2', label: 'Día 2 · Piernas', icon: 'fa-person-walking', color: 'green' },
  { id: 'day3', label: 'Día 3 · Pull', icon: 'fa-angles-down', color: 'orange' },
  { id: 'history', label: 'Historial', icon: 'fa-clock-rotate-left', color: 'purple' }
];

const COLOR_MAP = {
  blue:   { bg: 'bg-blue-500', bgLight: 'bg-blue-50', bgMed: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', ring: 'ring-blue-500', gradient: 'from-blue-500 to-blue-700' },
  green:  { bg: 'bg-emerald-500', bgLight: 'bg-emerald-50', bgMed: 'bg-emerald-100', text: 'text-emerald-600', border: 'border-emerald-200', ring: 'ring-emerald-500', gradient: 'from-emerald-500 to-emerald-700' },
  orange: { bg: 'bg-orange-500', bgLight: 'bg-orange-50', bgMed: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', ring: 'ring-orange-500', gradient: 'from-orange-500 to-orange-700' },
  purple: { bg: 'bg-purple-500', bgLight: 'bg-purple-50', bgMed: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', ring: 'ring-purple-500', gradient: 'from-purple-500 to-purple-700' },
  gray:   { bg: 'bg-gray-500', bgLight: 'bg-gray-50', bgMed: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', ring: 'ring-gray-500', gradient: 'from-gray-600 to-gray-800' }
};

const ROUTINES = {
  day1: {
    title: "Push — Pecho, Hombros y Tríceps",
    subtitle: "Día de empuje: musculatura anterior del tren superior",
    color: "blue",
    warmup: [
      {
        name: "Rotación de brazos",
        duration: "30 seg cada dirección",
        icon: "fa-rotate",
        animation: "anim-pulse",
        instructions: [
          "De pie, extiende los brazos a los lados a la altura de los hombros",
          "Realiza círculos pequeños hacia adelante durante 15 segundos",
          "Cambia la dirección y haz círculos hacia atrás 15 segundos",
          "Aumenta gradualmente el tamaño de los círculos"
        ],
        youtube: "rotación+de+brazos+calentamiento+hombros"
      },
      {
        name: "Estiramiento dinámico de pecho",
        duration: "30 seg",
        icon: "fa-up-down-left-right",
        animation: "anim-stretch",
        instructions: [
          "De pie, lleva ambos brazos hacia atrás abriendo el pecho",
          "Junta las escápulas (omóplatos) y mantén 2 segundos",
          "Suelta y cruza los brazos al frente como abrazándote",
          "Alterna de forma dinámica y controlada"
        ],
        youtube: "estiramiento+dinámico+pecho+calentamiento"
      },
      {
        name: "Flexiones en pared",
        duration: "10 repeticiones",
        icon: "fa-hands",
        animation: "anim-press",
        instructions: [
          "Colócate frente a una pared a un brazo de distancia",
          "Pon las manos en la pared a la altura del pecho, separadas al ancho de los hombros",
          "Flexiona los codos acercando el pecho lentamente a la pared",
          "Empuja de vuelta a la posición inicial de forma controlada"
        ],
        youtube: "flexiones+en+pared+wall+push+ups+principiantes"
      }
    ],
    exercises: [
      {
        name: "Press de pecho con mancuernas",
        muscle: "Pecho",
        sets: 3, reps: "12", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-press",
        instructions: [
          "Acuéstate en un banco plano con una mancuerna en cada mano",
          "Sostén las mancuernas a la altura del pecho, codos a 45° del cuerpo",
          "Empuja las mancuernas hacia arriba extendiendo los brazos completamente",
          "Baja controladamente hasta que los codos queden al nivel del banco"
        ],
        tips: "Mantén los pies firmes en el suelo. No arquees excesivamente la espalda baja. Exhala al empujar, inhala al bajar.",
        youtube: "press+pecho+mancuernas+técnica"
      },
      {
        name: "Press inclinado con mancuernas",
        muscle: "Pecho superior",
        sets: 3, reps: "10", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-press",
        instructions: [
          "Ajusta el banco a una inclinación de 30-45 grados",
          "Acuéstate y sostén las mancuernas a la altura de los hombros",
          "Empuja las mancuernas hacia arriba y ligeramente hacia el centro",
          "Baja de forma controlada a la posición inicial"
        ],
        tips: "La inclinación activa más la parte superior del pecho. No inclines el banco más de 45° para evitar cargar demasiado los hombros.",
        youtube: "press+inclinado+mancuernas+pecho"
      },
      {
        name: "Aperturas con mancuernas",
        muscle: "Pecho",
        sets: 3, reps: "12", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-stretch",
        instructions: [
          "Acuéstate en banco plano con mancuernas sobre el pecho, brazos extendidos",
          "Con una ligera flexión en los codos, abre los brazos hacia los lados",
          "Baja hasta sentir un estiramiento cómodo en el pecho",
          "Cierra los brazos volviendo a la posición inicial, como si abrazaras un árbol"
        ],
        tips: "Usa un peso ligero-moderado. Mantén la ligera flexión en los codos durante todo el movimiento. No bajes más allá de donde sientas comodidad.",
        youtube: "aperturas+mancuernas+pecho+banco"
      },
      {
        name: "Press militar con mancuernas",
        muscle: "Hombros",
        sets: 3, reps: "10", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-press",
        instructions: [
          "Siéntate en un banco con respaldo vertical, una mancuerna en cada mano",
          "Lleva las mancuernas a la altura de los hombros, palmas mirando al frente",
          "Empuja hacia arriba hasta extender los brazos completamente",
          "Baja controladamente hasta la altura de los hombros"
        ],
        tips: "Mantén el core activado y la espalda pegada al respaldo. No uses impulso con las piernas. Respira de forma controlada.",
        youtube: "press+militar+mancuernas+hombros"
      },
      {
        name: "Elevaciones laterales",
        muscle: "Hombros",
        sets: 3, reps: "12", rest: "45 seg",
        icon: "fa-dumbbell", animation: "anim-raise",
        instructions: [
          "De pie, sostén una mancuerna ligera en cada mano a los costados",
          "Con los codos ligeramente flexionados, levanta los brazos hacia los lados",
          "Sube hasta que los brazos queden paralelos al suelo (forma de T)",
          "Baja lentamente de forma controlada"
        ],
        tips: "Usa un peso que puedas controlar. No subas más allá de la altura de los hombros. Imagina que viertes agua de una jarra al subir (ligera rotación interna).",
        youtube: "elevaciones+laterales+hombros+técnica"
      },
      {
        name: "Extensión de tríceps sobre la cabeza",
        muscle: "Tríceps",
        sets: 3, reps: "12", rest: "45 seg",
        icon: "fa-dumbbell", animation: "anim-curl",
        instructions: [
          "De pie o sentado, sostén una mancuerna con ambas manos detrás de la cabeza",
          "Los codos deben apuntar hacia arriba, cerca de las orejas",
          "Extiende los brazos hacia arriba estirando completamente los tríceps",
          "Baja la mancuerna detrás de la cabeza de forma controlada"
        ],
        tips: "Mantén los codos lo más cerca posible de la cabeza. No muevas los hombros, solo los antebrazos. Usa un peso que permita el rango completo.",
        youtube: "extensión+tríceps+mancuerna+sobre+cabeza"
      },
      {
        name: "Fondos en banco (Dips)",
        muscle: "Tríceps",
        sets: 3, reps: "10", rest: "45 seg",
        icon: "fa-chair", animation: "anim-squat",
        instructions: [
          "Siéntate al borde de un banco firme, manos apoyadas a los lados",
          "Desliza el cuerpo fuera del banco, apoyándote solo en las manos",
          "Flexiona los codos bajando el cuerpo de forma controlada",
          "Empuja hacia arriba hasta extender los brazos"
        ],
        tips: "Mantén la espalda cerca del banco. Los pies pueden estar apoyados en el suelo (más fácil) o extendidos (más difícil). No bajes más de 90° en los codos.",
        youtube: "fondos+banco+tríceps+dips"
      }
    ],
    stretching: [
      {
        name: "Estiramiento de pecho en marco de puerta",
        duration: "30 seg cada lado",
        icon: "fa-door-open",
        animation: "anim-stretch",
        instructions: [
          "Colócate en el marco de una puerta",
          "Pon el antebrazo en el marco con el codo a 90°",
          "Da un paso adelante hasta sentir el estiramiento en el pecho",
          "Mantén 30 segundos y cambia de lado"
        ],
        youtube: "estiramiento+pecho+marco+puerta+doorway+stretch"
      },
      {
        name: "Estiramiento de hombro cruzado",
        duration: "30 seg cada brazo",
        icon: "fa-arrows-left-right",
        animation: "anim-stretch",
        instructions: [
          "Lleva un brazo extendido al frente cruzándolo sobre el pecho",
          "Con la otra mano, presiona suavemente el brazo hacia tu cuerpo",
          "Siente el estiramiento en la parte posterior del hombro",
          "Mantén 30 segundos y cambia de brazo"
        ],
        youtube: "estiramiento+hombro+cruzado+cross+body+shoulder+stretch"
      },
      {
        name: "Estiramiento de tríceps",
        duration: "30 seg cada brazo",
        icon: "fa-hand-back-fist",
        animation: "anim-stretch",
        instructions: [
          "Lleva un brazo por encima de la cabeza, doblando el codo",
          "La mano debe llegar a tocar la parte superior de la espalda",
          "Con la otra mano, presiona suavemente el codo hacia abajo",
          "Mantén 30 segundos y cambia de brazo"
        ],
        youtube: "estiramiento+tríceps+overhead+tricep+stretch"
      }
    ]
  },

  day2: {
    title: "Piernas — Parte Frontal y Posterior",
    subtitle: "Día de pierna completa: cuádriceps, isquiotibiales y pantorrillas",
    color: "green",
    warmup: [
      {
        name: "Caminata ligera en caminadora",
        duration: "3 minutos",
        icon: "fa-person-walking",
        animation: "anim-walk",
        instructions: [
          "Sube a la caminadora a velocidad baja (4-5 km/h)",
          "Camina de forma natural con pasos amplios",
          "Balancea los brazos de forma relajada",
          "Aumenta ligeramente la velocidad cada minuto"
        ],
        youtube: "calentamiento+caminadora+antes+piernas"
      },
      {
        name: "Sentadillas con peso corporal",
        duration: "10 repeticiones",
        icon: "fa-person",
        animation: "anim-squat",
        instructions: [
          "De pie, separa los pies al ancho de los hombros",
          "Baja flexionando rodillas y caderas como si te sentaras",
          "Mantén el pecho arriba y la espalda recta",
          "Sube a la posición inicial empujando con los talones"
        ],
        youtube: "sentadillas+peso+corporal+bodyweight+squats+principiantes"
      },
      {
        name: "Balanceo de piernas",
        duration: "10 cada pierna",
        icon: "fa-shoe-prints",
        animation: "anim-raise",
        instructions: [
          "De pie, apóyate en una pared o barra para mantener el equilibrio",
          "Balancea una pierna hacia adelante y atrás de forma controlada",
          "El movimiento debe venir de la cadera",
          "Realiza 10 balanceos y cambia de pierna"
        ],
        youtube: "balanceo+piernas+leg+swings+calentamiento"
      }
    ],
    exercises: [
      {
        name: "Sentadilla goblet con mancuerna",
        muscle: "Cuádriceps / Glúteos",
        sets: 3, reps: "12", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-squat",
        instructions: [
          "De pie, sostén una mancuerna verticalmente con ambas manos frente al pecho",
          "Separa los pies ligeramente más ancho que los hombros, puntas hacia afuera",
          "Baja controladamente hasta que los muslos estén paralelos al suelo",
          "Empuja con los talones para volver arriba, apretando los glúteos"
        ],
        tips: "Mantén el pecho arriba y los codos apuntando hacia abajo entre las rodillas. Las rodillas deben seguir la dirección de los pies.",
        youtube: "sentadilla+goblet+mancuerna+técnica"
      },
      {
        name: "Prensa de piernas",
        muscle: "Cuádriceps / Glúteos",
        sets: 3, reps: "12", rest: "90 seg",
        icon: "fa-square", animation: "anim-press",
        instructions: [
          "Siéntate en la máquina de prensa con la espalda bien apoyada",
          "Coloca los pies en la plataforma al ancho de los hombros",
          "Desbloquea la seguridad y baja la plataforma flexionando las rodillas",
          "Empuja la plataforma hasta casi extender las piernas (no bloquees)"
        ],
        tips: "No bloquees las rodillas al extender. Mantén la espalda baja pegada al respaldo. Baja hasta que las rodillas formen 90°.",
        youtube: "prensa+piernas+leg+press+técnica"
      },
      {
        name: "Peso muerto rumano con mancuernas",
        muscle: "Isquiotibiales / Glúteos",
        sets: 3, reps: "10", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-squat",
        instructions: [
          "De pie, sostén mancuernas frente a los muslos con agarre pronado",
          "Con las rodillas ligeramente flexionadas, inclínate desde la cadera",
          "Baja las mancuernas por la parte frontal de las piernas",
          "Sube apretando los glúteos e isquiotibiales hasta quedar erguido"
        ],
        tips: "La espalda debe permanecer RECTA en todo momento. El movimiento es de bisagra en la cadera. Siente el estiramiento en los isquiotibiales al bajar.",
        youtube: "peso+muerto+rumano+mancuernas+técnica"
      },
      {
        name: "Curl de piernas en máquina",
        muscle: "Isquiotibiales",
        sets: 3, reps: "12", rest: "45 seg",
        icon: "fa-gears", animation: "anim-curl",
        instructions: [
          "Acuéstate boca abajo en la máquina de curl",
          "Ajusta la almohadilla para que quede justo encima de los tobillos",
          "Flexiona las rodillas llevando los talones hacia los glúteos",
          "Baja lentamente de forma controlada hasta la posición inicial"
        ],
        tips: "No levantes la cadera del banco. Controla especialmente la fase de bajada (excéntrica). Aprieta los isquiotibiales en la parte alta.",
        youtube: "curl+piernas+máquina+acostado"
      },
      {
        name: "Elevación de pantorrillas",
        muscle: "Pantorrillas",
        sets: 3, reps: "15", rest: "30 seg",
        icon: "fa-shoe-prints", animation: "anim-press",
        instructions: [
          "De pie en el borde de un escalón o plataforma, solo los dedos apoyados",
          "Sostén una mancuerna o apóyate para equilibrarte",
          "Sube elevándote sobre las puntas de los pies lo más alto posible",
          "Baja lentamente hasta sentir el estiramiento en las pantorrillas"
        ],
        tips: "Realiza el movimiento de forma lenta y controlada. Mantén una pausa de 1-2 segundos en la parte alta. Puedes hacer una pierna a la vez si prefieres.",
        youtube: "elevación+pantorrillas+calf+raises"
      }
    ],
    stretching: [
      {
        name: "Estiramiento de cuádriceps de pie",
        duration: "30 seg cada pierna",
        icon: "fa-person",
        animation: "anim-stretch",
        instructions: [
          "De pie, apóyate en una pared si es necesario",
          "Flexiona una rodilla llevando el talón hacia el glúteo",
          "Sostén el pie con la mano del mismo lado",
          "Mantén las rodillas juntas y siente el estiramiento en la parte frontal del muslo"
        ],
        youtube: "estiramiento+cuadriceps+de+pie+standing+quad+stretch"
      },
      {
        name: "Estiramiento de isquiotibiales sentado",
        duration: "30 seg cada pierna",
        icon: "fa-person",
        animation: "anim-stretch",
        instructions: [
          "Siéntate en el suelo con una pierna extendida y la otra flexionada",
          "Inclínate hacia adelante desde la cadera hacia el pie extendido",
          "Mantén la espalda lo más recta posible",
          "Siente el estiramiento en la parte posterior del muslo"
        ],
        youtube: "estiramiento+isquiotibiales+sentado+hamstring+stretch"
      },
      {
        name: "Estiramiento de pantorrillas en pared",
        duration: "30 seg cada pierna",
        icon: "fa-person",
        animation: "anim-stretch",
        instructions: [
          "Colócate frente a una pared y apoya las manos",
          "Da un paso atrás con una pierna, manteniendo el talón en el suelo",
          "Flexiona la rodilla delantera, empujando la cadera hacia adelante",
          "Siente el estiramiento en la pantorrilla de la pierna de atrás"
        ],
        youtube: "estiramiento+pantorrillas+pared+calf+stretch"
      }
    ]
  },

  day3: {
    title: "Pull — Espalda y Bíceps",
    subtitle: "Día de jalón: musculatura posterior del tren superior",
    color: "orange",
    warmup: [
      {
        name: "Rotación de brazos amplia",
        duration: "30 seg cada dirección",
        icon: "fa-rotate",
        animation: "anim-pulse",
        instructions: [
          "De pie, extiende los brazos a los lados",
          "Realiza círculos amplios hacia adelante durante 15 segundos",
          "Cambia a círculos amplios hacia atrás durante 15 segundos",
          "Siente cómo se activan los músculos de la espalda"
        ],
        youtube: "rotación+brazos+amplia+arm+circles+calentamiento+espalda"
      },
      {
        name: "Encogimiento de hombros dinámico",
        duration: "10 repeticiones",
        icon: "fa-arrows-up-down",
        animation: "anim-press",
        instructions: [
          "De pie con los brazos a los costados",
          "Sube los hombros hacia las orejas de forma controlada",
          "Mantén 2 segundos arriba apretando los trapecios",
          "Baja lentamente los hombros a la posición natural"
        ],
        youtube: "encogimiento+hombros+shrugs+calentamiento+trapecios"
      },
      {
        name: "Remo ligero con banda o mancuerna ligera",
        duration: "10 repeticiones",
        icon: "fa-dumbbell",
        animation: "anim-pull",
        instructions: [
          "De pie, inclínate ligeramente hacia adelante desde la cadera",
          "Sostén una mancuerna ligera o banda en cada mano",
          "Tira los codos hacia atrás, juntando las escápulas",
          "Extiende los brazos de vuelta de forma controlada"
        ],
        youtube: "remo+ligero+mancuerna+calentamiento+espalda"
      }
    ],
    exercises: [
      {
        name: "Jalón al pecho (Lat Pulldown)",
        muscle: "Espalda (Dorsales)",
        sets: 3, reps: "12", rest: "60 seg",
        icon: "fa-arrow-down-long", animation: "anim-pull",
        instructions: [
          "Siéntate en la máquina de jalón con los muslos bajo las almohadillas",
          "Agarra la barra con un agarre amplio, más ancho que los hombros",
          "Tira la barra hacia abajo hasta la parte superior del pecho",
          "Sube la barra de forma controlada hasta extender los brazos"
        ],
        tips: "Inclínate ligeramente hacia atrás. Concéntrate en tirar con los codos, no con las manos. Aprieta la espalda al final del movimiento.",
        youtube: "jalón+al+pecho+lat+pulldown+técnica"
      },
      {
        name: "Remo con mancuerna a un brazo",
        muscle: "Espalda (Dorsales)",
        sets: 3, reps: "10 c/lado", rest: "60 seg",
        icon: "fa-dumbbell", animation: "anim-pull",
        instructions: [
          "Apoya una rodilla y una mano en un banco, la otra pierna firme en el suelo",
          "Sostén una mancuerna con la mano libre, brazo extendido",
          "Tira la mancuerna hacia la cadera, llevando el codo hacia atrás",
          "Baja de forma controlada y repite. Luego cambia de lado"
        ],
        tips: "Mantén la espalda paralela al suelo. El codo debe pasar cerca del cuerpo. No gires el torso al subir la mancuerna.",
        youtube: "remo+mancuerna+un+brazo+espalda"
      },
      {
        name: "Remo sentado en máquina",
        muscle: "Espalda media",
        sets: 3, reps: "12", rest: "60 seg",
        icon: "fa-gears", animation: "anim-pull",
        instructions: [
          "Siéntate en la máquina de remo con los pies en la plataforma",
          "Agarra las manijas con ambas manos, brazos extendidos",
          "Tira las manijas hacia el abdomen, juntando las escápulas",
          "Extiende los brazos de forma controlada a la posición inicial"
        ],
        tips: "Mantén el pecho arriba y no redondees la espalda. El movimiento debe ser fluido. Pausa brevemente cuando las manos lleguen al abdomen.",
        youtube: "remo+sentado+máquina+cable+espalda"
      },
      {
        name: "Curl con mancuernas",
        muscle: "Bíceps",
        sets: 3, reps: "12", rest: "45 seg",
        icon: "fa-dumbbell", animation: "anim-curl",
        instructions: [
          "De pie, sostén una mancuerna en cada mano con los brazos extendidos",
          "Las palmas deben mirar hacia adelante (agarre supino)",
          "Flexiona los codos subiendo las mancuernas hacia los hombros",
          "Baja de forma controlada hasta extender los brazos completamente"
        ],
        tips: "Mantén los codos pegados al cuerpo, solo mueve los antebrazos. No uses impulso del cuerpo. Puedes alternar brazos si prefieres.",
        youtube: "curl+bíceps+mancuernas+técnica"
      },
      {
        name: "Curl martillo",
        muscle: "Bíceps / Antebrazo",
        sets: 3, reps: "12", rest: "45 seg",
        icon: "fa-dumbbell", animation: "anim-curl",
        instructions: [
          "De pie, sostén mancuernas a los costados con palmas enfrentadas (agarre neutro)",
          "Flexiona los codos subiendo las mancuernas manteniendo las palmas enfrentadas",
          "Sube hasta la altura de los hombros",
          "Baja controladamente a la posición inicial"
        ],
        tips: "El agarre neutro (palmas enfrentadas) trabaja más el braquial y el antebrazo. Mantén los codos fijos al costado del cuerpo.",
        youtube: "curl+martillo+hammer+curl+bíceps"
      }
    ],
    treadmill: {
      name: "Caminadora — Acondicionamiento cardiovascular",
      duration: "20 minutos",
      icon: "fa-person-running",
      animation: "anim-walk",
      instructions: [
        "Comienza a 5 km/h durante los primeros 3 minutos",
        "Aumenta a 5.5-6 km/h a un ritmo cómodo de caminata rápida",
        "Puedes agregar una ligera inclinación (2-3%) para mayor intensidad",
        "Los últimos 2 minutos baja la velocidad a 4 km/h para enfriar"
      ],
      tips: "Esta sección es OPCIONAL. Solo hazla si tienes tiempo y energía. Mantén una conversación cómoda como indicador de intensidad adecuada.",
      optional: true,
      youtube: "caminadora+20+minutos+cardio+caminata+principiantes"
    },
    stretching: [
      {
        name: "Estiramiento de espalda (Cat-Cow)",
        duration: "30 seg",
        icon: "fa-cat",
        animation: "anim-stretch",
        instructions: [
          "En posición de cuatro puntos (manos y rodillas en el suelo)",
          "Arquea la espalda hacia arriba (como un gato asustado), mete la barbilla",
          "Luego hunde la espalda mirando hacia arriba (como una vaca)",
          "Alterna entre ambas posiciones de forma fluida"
        ],
        youtube: "cat+cow+stretch+estiramiento+espalda+gato+vaca"
      },
      {
        name: "Estiramiento de bíceps en pared",
        duration: "30 seg cada brazo",
        icon: "fa-hand",
        animation: "anim-stretch",
        instructions: [
          "De pie junto a una pared, extiende un brazo y coloca la palma en la pared",
          "Los dedos deben apuntar hacia atrás",
          "Gira lentamente el cuerpo alejándote de la pared",
          "Siente el estiramiento en el bíceps y el antebrazo"
        ],
        youtube: "estiramiento+biceps+pared+wall+bicep+stretch"
      },
      {
        name: "Estiramiento de espalda baja",
        duration: "30 seg",
        icon: "fa-person",
        animation: "anim-stretch",
        instructions: [
          "Acuéstate boca arriba con las rodillas flexionadas",
          "Lleva ambas rodillas al pecho y abrázalas con las manos",
          "Balancea suavemente de lado a lado",
          "Siente cómo se relaja la espalda baja"
        ],
        youtube: "estiramiento+espalda+baja+rodillas+al+pecho+lower+back+stretch"
      }
    ]
  }
};

// ==================== ESTADO ====================

let currentTab = 'dashboard';
let workoutLogs = JSON.parse(localStorage.getItem('fittrack_logs') || '[]');
let exerciseChecks = JSON.parse(localStorage.getItem('fittrack_checks') || '{}');
const _exRegistry = {};
let _exIdCounter = 0;

function registerExercise(ex, color) {
  const id = '_ex_' + (_exIdCounter++);
  _exRegistry[id] = { exercise: ex, color: color };
  return id;
}

// ==================== UTILIDADES ====================

function saveState() {
  localStorage.setItem('fittrack_logs', JSON.stringify(workoutLogs));
  localStorage.setItem('fittrack_checks', JSON.stringify(exerciseChecks));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function getDayLabel(dayId) {
  const map = { day1: 'Día 1 — Push', day2: 'Día 2 — Piernas', day3: 'Día 3 — Pull' };
  return map[dayId] || dayId;
}

function getDayColor(dayId) {
  const map = { day1: 'blue', day2: 'green', day3: 'orange' };
  return map[dayId] || 'gray';
}

function getStats() {
  const total = workoutLogs.length;
  const totalCal = workoutLogs.reduce((s, l) => s + (Number(l.totalCalories) || 0), 0);
  const totalActive = workoutLogs.reduce((s, l) => s + (Number(l.activeCalories) || 0), 0);
  const avgHR = total > 0 ? Math.round(workoutLogs.reduce((s, l) => s + (Number(l.avgHeartRate) || 0), 0) / total) : 0;
  const totalMin = workoutLogs.reduce((s, l) => s + (Number(l.duration) || 0), 0);
  const now = new Date();
  const thisWeek = workoutLogs.filter(l => {
    const diff = (now - new Date(l.date)) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).length;

  // Days since last session
  let daysSinceLast = total > 0 ? Math.floor((now - new Date(workoutLogs[workoutLogs.length - 1].date)) / (1000 * 60 * 60 * 24)) : 999;

  // Average kcal per session (last 10 sessions)
  const recent = workoutLogs.slice(-10);
  const avgKcalSession = recent.length > 0 ? Math.round(recent.reduce((s, l) => s + (Number(l.activeCalories) || 0), 0) / recent.length) : 0;

  // Average minutes per session (last 10)
  const avgMinSession = recent.length > 0 ? Math.round(recent.reduce((s, l) => s + (Number(l.duration) || 0), 0) / recent.length) : 0;

  // Weekly minutes
  const weekMin = workoutLogs.filter(l => (now - new Date(l.date)) / (1000 * 60 * 60 * 24) <= 7).reduce((s, l) => s + (Number(l.duration) || 0), 0);

  // Health status: green / yellow / red
  // Sessions this week: ≥3 green, ≥1 yellow, 0 red
  const weekStatus = thisWeek >= 3 ? 'green' : thisWeek >= 1 ? 'yellow' : 'red';

  // Kcal: ≥150 avg green, ≥80 yellow, <80 red
  const kcalStatus = total === 0 ? 'red' : avgKcalSession >= 150 ? 'green' : avgKcalSession >= 80 ? 'yellow' : 'red';

  // Minutes: ≥90 weekly green, ≥30 yellow, <30 red
  const minStatus = weekMin >= 90 ? 'green' : weekMin >= 30 ? 'yellow' : 'red';

  // Overall: red if 0 sessions in 5+ days OR week is red
  // yellow if only 1 this week, green if ≥3
  const overallStatus = (daysSinceLast >= 5 || (total > 0 && thisWeek === 0)) ? 'red'
    : weekStatus === 'red' ? 'red'
    : (weekStatus === 'yellow' || kcalStatus === 'yellow') ? 'yellow'
    : 'green';

  return { total, totalCal, totalActive, avgHR, totalMin, thisWeek, daysSinceLast, avgKcalSession, avgMinSession, weekMin, weekStatus, kcalStatus, minStatus, overallStatus };
}

// ==================== RENDERIZADO ====================

function renderTabs() {
  const container = document.getElementById('tabContainer');
  const mobileContainer = document.getElementById('mobileTabContainer');
  container.innerHTML = TABS.map(tab => {
    const c = COLOR_MAP[tab.color];
    const isActive = currentTab === tab.id;
    return `
      <button onclick="switchTab('${tab.id}')"
        class="tab-btn flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
        ${isActive ? `${c.bg} text-white shadow-md active` : `${c.bgLight} ${c.text} hover:${c.bgMed}`}">
        <i class="fa-solid ${tab.icon} text-xs"></i>
        <span>${tab.label}</span>
      </button>
    `;
  }).join('');
  if (mobileContainer) {
    mobileContainer.innerHTML = TABS.map(tab => {
      const isActive = currentTab === tab.id;
      return `
        <button onclick="switchTab('${tab.id}')"
          class="mobile-nav-btn ${isActive ? 'active' : ''} flex flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-semibold">
          <i class="fa-solid ${tab.icon} text-base"></i>
          <span class="truncate w-full text-center">${tab.id === 'dashboard' ? 'Inicio' : tab.id === 'history' ? 'Datos' : tab.label.split('·')[0].trim()}</span>
        </button>
      `;
    }).join('');
  }
}

function switchTab(tabId) {
  currentTab = tabId;
  renderTabs();
  renderContent();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderContent() {
  const main = document.getElementById('mainContent');
  if (currentTab === 'dashboard') {
    renderDashboard(main);
  } else if (currentTab === 'history') {
    renderHistory(main);
  } else {
    renderDay(main, currentTab);
  }
}

// ==================== DASHBOARD ====================

function renderDashboard(container) {
  const stats = getStats();
  const lastLog = workoutLogs.length > 0 ? workoutLogs[workoutLogs.length - 1] : null;
  const nextDay = getNextDay();

  // Status color helpers
  const statusColor = (s) => ({
    green:  { bg: 'bg-emerald-500', bgLight: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', ring: 'ring-emerald-400', emoji: '🟢', label: 'Excelente' },
    yellow: { bg: 'bg-amber-500',   bgLight: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200',   ring: 'ring-amber-400',   emoji: '🟡', label: 'Puede mejorar' },
    red:    { bg: 'bg-red-500',     bgLight: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200',     ring: 'ring-red-400',     emoji: '🔴', label: 'Atención' }
  }[s]);

  const sc = statusColor(stats.overallStatus);
  const weekSC = statusColor(stats.weekStatus);
  const kcalSC = statusColor(stats.kcalStatus);
  const minSC = statusColor(stats.minStatus);

  // Overall status gradient
  const overallGradients = {
    green:  'from-emerald-800 via-emerald-700 to-teal-600',
    yellow: 'from-amber-700 via-amber-600 to-orange-500',
    red:    'from-red-800 via-red-700 to-rose-600'
  };

  container.innerHTML = `
    <div class="fade-in">
      <!-- Welcome with overall status -->
      <div class="hero-card bg-gradient-to-br ${overallGradients[stats.overallStatus] || 'from-slate-950 via-blue-800 to-indigo-700'} p-6 text-white mb-5 shadow-xl">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <i class="fa-solid ${stats.overallStatus === 'green' ? 'fa-heart-pulse' : stats.overallStatus === 'yellow' ? 'fa-triangle-exclamation' : 'fa-circle-exclamation'} text-2xl"></i>
          </div>
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">¡Hola, Papá!</h2>
            <p class="text-white/80 text-sm flex items-center gap-2">
              Estado general: <span class="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold">${sc.emoji} ${sc.label}</span>
              ${stats.daysSinceLast < 999 && stats.daysSinceLast > 0 ? `· Última sesión hace ${stats.daysSinceLast} día${stats.daysSinceLast > 1 ? 's' : ''}` : stats.daysSinceLast === 0 ? '· ¡Entrenaste hoy!' : ''}
            </p>
          </div>
        </div>

        <!-- Stat cards with semaphore colors -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="rounded-xl p-3 backdrop-blur-sm border ${weekSC.border} ${weekSC.bgLight}">
            <p class="text-xs ${weekSC.text} font-semibold">Esta semana</p>
            <p class="text-2xl font-extrabold ${weekSC.text}">${stats.thisWeek} <span class="text-sm font-normal">sesiones</span></p>
            <p class="text-[10px] ${weekSC.text} opacity-70 mt-0.5">${stats.weekStatus === 'green' ? 'Meta cumplida ≥3' : stats.weekStatus === 'yellow' ? 'Falta ejercicio' : 'Sin sesiones esta semana'}</p>
          </div>
          <div class="bg-white/15 rounded-xl p-3 backdrop-blur-sm">
            <p class="text-xs text-blue-200">Sesiones totales</p>
            <p class="text-2xl font-extrabold">${stats.total}</p>
            <p class="text-[10px] text-white/50 mt-0.5">Histórico completo</p>
          </div>
          <div class="rounded-xl p-3 backdrop-blur-sm border ${kcalSC.border} ${kcalSC.bgLight}">
            <p class="text-xs ${kcalSC.text} font-semibold">Kcal / sesión</p>
            <p class="text-2xl font-extrabold ${kcalSC.text}">${stats.avgKcalSession} <span class="text-sm font-normal">prom.</span></p>
            <p class="text-[10px] ${kcalSC.text} opacity-70 mt-0.5">${stats.kcalStatus === 'green' ? 'Buen ritmo ≥150' : stats.kcalStatus === 'yellow' ? 'Puede mejorar' : 'Bajo rendimiento'}</p>
          </div>
          <div class="rounded-xl p-3 backdrop-blur-sm border ${minSC.border} ${minSC.bgLight}">
            <p class="text-xs ${minSC.text} font-semibold">Min. esta semana</p>
            <p class="text-2xl font-extrabold ${minSC.text}">${stats.weekMin} <span class="text-sm font-normal">min</span></p>
            <p class="text-[10px] ${minSC.text} opacity-70 mt-0.5">${stats.minStatus === 'green' ? 'Meta cumplida ≥90' : stats.minStatus === 'yellow' ? 'En camino ≥30' : 'Necesita más actividad'}</p>
          </div>
        </div>
      </div>

      <!-- Totals bar -->
      <div class="premium-card rounded-[1.5rem] p-4 mb-5">
        <div class="grid grid-cols-3 gap-3 text-center">
          <div>
            <p class="text-2xl font-extrabold text-gray-900">${stats.totalActive.toLocaleString()}</p>
            <p class="text-xs text-gray-500">Kcal activas totales</p>
          </div>
          <div>
            <p class="text-2xl font-extrabold text-gray-900">${stats.totalMin}</p>
            <p class="text-xs text-gray-500">Minutos totales</p>
          </div>
          <div>
            <p class="text-2xl font-extrabold text-gray-900">${stats.avgHR > 0 ? stats.avgHR : '—'}</p>
            <p class="text-xs text-gray-500">FC prom. (bpm)</p>
          </div>
        </div>
      </div>

      <!-- Next workout suggestion -->
      <div class="grid sm:grid-cols-2 gap-4 mb-5">
        <div class="premium-card rounded-[1.5rem] p-5 stat-card">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <i class="fa-solid fa-calendar-check text-emerald-600"></i>
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">Próxima sesión</h3>
              <p class="text-sm text-gray-500">Tu siguiente entrenamiento</p>
            </div>
          </div>
          <button onclick="switchTab('${nextDay}')"
            class="w-full bg-gradient-to-r ${COLOR_MAP[getDayColor(nextDay)].gradient} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
            <i class="fa-solid fa-play mr-2"></i>${getDayLabel(nextDay)}
          </button>
        </div>
        <div class="premium-card rounded-[1.5rem] p-5 stat-card">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <i class="fa-solid fa-chart-simple text-amber-600"></i>
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">Promedio por sesión</h3>
              <p class="text-sm text-gray-500">Últimas 10 sesiones</p>
            </div>
          </div>
          <div class="flex items-baseline gap-4">
            <p class="text-3xl font-bold text-gray-900">${stats.avgKcalSession} <span class="text-sm font-normal text-gray-400">kcal</span></p>
            <p class="text-lg font-bold text-gray-600">${stats.avgMinSession} <span class="text-sm font-normal text-gray-400">min</span></p>
          </div>
        </div>
      </div>

      <!-- Routine overview -->
      <h3 class="text-lg font-bold text-gray-900 mb-3">
        <i class="fa-solid fa-list-check mr-2 text-gray-400"></i>Tu Rutina Semanal
      </h3>
      <div class="grid sm:grid-cols-3 gap-4 mb-6">
        ${['day1', 'day2', 'day3'].map(dayId => {
          const r = ROUTINES[dayId];
          const c = COLOR_MAP[r.color];
          const totalEx = r.exercises.length + (r.treadmill ? 1 : 0);
          return `
          <div class="premium-card rounded-[1.5rem] overflow-hidden stat-card cursor-pointer" onclick="switchTab('${dayId}')">
            <div class="bg-gradient-to-r ${c.gradient} p-5 text-white">
              <h4 class="font-bold">${r.title.split('—')[0].trim()}</h4>
              <p class="text-sm opacity-80">${r.title.split('—')[1]?.trim() || ''}</p>
            </div>
            <div class="p-4">
              <div class="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <i class="fa-solid fa-fire-flame-curved text-orange-400"></i>
                <span>Calentamiento · ${r.warmup.length} ejercicios</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <i class="fa-solid fa-dumbbell ${c.text}"></i>
                <span>Ejercicios · ${totalEx} movimientos</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <i class="fa-solid fa-spa text-purple-400"></i>
                <span>Estiramiento · ${r.stretching.length} ejercicios</span>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>

      <!-- Recent logs -->
      ${workoutLogs.length > 0 ? `
      <h3 class="text-lg font-bold text-gray-900 mb-3">
        <i class="fa-solid fa-clock-rotate-left mr-2 text-gray-400"></i>Registros Recientes
      </h3>
      <div class="space-y-2">
        ${workoutLogs.slice(-5).reverse().map(log => {
          const c = COLOR_MAP[getDayColor(log.day)];
          return `
          <div class="bg-white rounded-xl p-4 border shadow-sm flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 ${c.bgMed} rounded-lg flex items-center justify-center">
                <i class="fa-solid fa-dumbbell ${c.text}"></i>
              </div>
              <div>
                <p class="font-medium text-gray-900">${getDayLabel(log.day)}</p>
                <p class="text-sm text-gray-500">${formatDate(log.date)}</p>
              </div>
            </div>
            <div class="flex items-center gap-4 text-sm text-gray-600">
              <span><i class="fa-solid fa-fire text-orange-400 mr-1"></i>${log.activeCalories || 0} kcal</span>
              <span class="hidden sm:inline"><i class="fa-solid fa-heart text-red-400 mr-1"></i>${log.avgHeartRate || 0} bpm</span>
              <span><i class="fa-solid fa-clock text-blue-400 mr-1"></i>${log.duration || 0} min</span>
            </div>
          </div>`;
        }).join('')}
      </div>` : `
      <div class="bg-white rounded-xl p-8 border shadow-sm text-center">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="fa-solid fa-clipboard-list text-2xl text-gray-400"></i>
        </div>
        <h3 class="font-semibold text-gray-700 mb-1">Sin registros aún</h3>
        <p class="text-sm text-gray-500">Completa tu primera sesión para ver tus estadísticas aquí</p>
      </div>`}
    </div>
  `;

  // Show inactivity alert if status is red and user has logged before
  if (stats.overallStatus === 'red' && stats.total > 0) {
    showInactivityAlert(stats);
  }
}

function getNextDay() {
  if (workoutLogs.length === 0) return 'day1';
  const last = workoutLogs[workoutLogs.length - 1].day;
  if (last === 'day1') return 'day2';
  if (last === 'day2') return 'day3';
  return 'day1';
}

// ==================== DAY VIEW ====================

function renderDay(container, dayId) {
  const routine = ROUTINES[dayId];
  const c = COLOR_MAP[routine.color];
  const checksKey = dayId;

  container.innerHTML = `
    <div class="fade-in">
      <!-- Day header -->
      <div class="hero-card bg-gradient-to-br ${c.gradient} p-6 text-white mb-5 shadow-xl">
        <h2 class="text-2xl font-bold mb-1">${routine.title}</h2>
        <p class="text-white/80">${routine.subtitle}</p>
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <div class="bg-white/20 rounded-lg px-3 py-1 text-sm backdrop-blur-sm">
            <i class="fa-solid fa-fire-flame-curved mr-1"></i>Calentamiento: ${routine.warmup.length} ejercicios
          </div>
          <div class="bg-white/20 rounded-lg px-3 py-1 text-sm backdrop-blur-sm">
            <i class="fa-solid fa-dumbbell mr-1"></i>${routine.exercises.length} ejercicios
          </div>
          <div class="bg-white/20 rounded-lg px-3 py-1 text-sm backdrop-blur-sm">
            <i class="fa-solid fa-spa mr-1"></i>${routine.stretching.length} estiramientos
          </div>
        </div>
      </div>

      <!-- Progress -->
      <div class="premium-card rounded-[1.5rem] p-4 mb-6">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-gray-700">Progreso de la sesión</span>
          <span class="text-sm font-bold ${c.text}" id="progressText-${dayId}">0%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3">
          <div class="progress-fill ${c.bg} h-3 rounded-full" id="progressBar-${dayId}" style="width: 0%"></div>
        </div>
      </div>

      <!-- WARM-UP SECTION -->
      <div class="section-card mb-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-fire-flame-curved text-orange-500"></i>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-900">Calentamiento</h3>
            <p class="text-sm text-gray-500">Prepara tus músculos antes de comenzar (5-8 min)</p>
          </div>
        </div>
        <div class="space-y-3">
          ${routine.warmup.map((ex, i) => renderMiniCard(ex, dayId, 'warmup', i, 'orange')).join('')}
        </div>
      </div>

      <!-- EXERCISES SECTION -->
      <div class="section-card mb-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 ${c.bgMed} rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-dumbbell ${c.text}"></i>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-900">Ejercicios Principales</h3>
            <p class="text-sm text-gray-500">Realiza cada ejercicio con buena técnica</p>
          </div>
        </div>
        <div class="space-y-3">
          ${routine.exercises.map((ex, i) => renderExerciseCard(ex, dayId, i, routine.color)).join('')}
        </div>
      </div>

      <!-- TREADMILL (Day 3 only) -->
      ${routine.treadmill ? `
      <div class="section-card mb-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-person-running text-red-500"></i>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-900">Acondicionamiento Cardiovascular</h3>
            <p class="text-sm text-gray-500">Opcional — Solo si tienes tiempo y energía</p>
          </div>
        </div>
        ${renderTreadmillCard(routine.treadmill, dayId)}
      </div>` : ''}

      <!-- STRETCHING SECTION -->
      <div class="section-card mb-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-spa text-purple-500"></i>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-900">Estiramiento Final</h3>
            <p class="text-sm text-gray-500">Relaja tus músculos después del ejercicio (5 min)</p>
          </div>
        </div>
        <div class="space-y-3">
          ${routine.stretching.map((ex, i) => renderMiniCard(ex, dayId, 'stretch', i, 'purple')).join('')}
        </div>
      </div>

      <!-- COMPLETE BUTTON -->
      <div class="text-center mb-8">
        <button onclick="openLogModal('${dayId}')"
          class="bg-gradient-to-r ${c.gradient} text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
          <i class="fa-solid fa-circle-check mr-2"></i>Registrar Sesión Completada
        </button>
        <p class="text-sm text-gray-500 mt-2">Ingresa tus datos del Apple Watch al finalizar</p>
      </div>
    </div>
  `;

  updateProgress(dayId);
}

function renderMiniCard(ex, dayId, section, index, color) {
  const checkId = `${dayId}_${section}_${index}`;
  const isChecked = exerciseChecks[checkId] || false;
  const cMap = { orange: 'bg-orange-50 border-orange-200 text-orange-600', purple: 'bg-purple-50 border-purple-200 text-purple-600' };
  const cBg = color === 'orange' ? 'bg-orange-500' : 'bg-purple-500';

  return `
    <div class="premium-card p-3 sm:p-4 exercise-card flex items-center gap-3 ${isChecked ? 'opacity-60' : ''}">
      <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCheck('${checkId}', '${dayId}')"
        class="w-5 h-5 rounded border-gray-300 ${color === 'orange' ? 'accent-orange-500' : 'accent-purple-500'} cursor-pointer flex-shrink-0">
      <div class="w-12 h-12 ${color === 'orange' ? 'bg-orange-100 text-orange-600' : 'bg-purple-100 text-purple-600'} rounded-2xl flex items-center justify-center flex-shrink-0">
        <i class="fa-solid ${ex.icon} ${ex.animation}"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <span class="font-medium text-gray-900 ${isChecked ? 'line-through' : ''}">${ex.name}</span>
        </div>
        <p class="text-sm text-gray-500">${ex.duration}</p>
      </div>
      <button onclick="openDemoById('${registerExercise(ex, color)}')"
        class="flex-shrink-0 ${cMap[color] || ''} border px-3 py-2 rounded-2xl text-xs font-bold hover:shadow-sm transition-all">
        <i class="fa-solid fa-circle-play mr-1"></i>¿Cómo se hace?
      </button>
    </div>
  `;
}

function renderExerciseCard(ex, dayId, index, color) {
  const checkId = `${dayId}_ex_${index}`;
  const isChecked = exerciseChecks[checkId] || false;
  const c = COLOR_MAP[color];

  return `
    <div class="premium-card exercise-card overflow-hidden ${isChecked ? 'opacity-60' : ''}">
      <div class="p-4">
        <div class="flex items-start gap-4">
          <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCheck('${checkId}', '${dayId}')"
            class="w-5 h-5 rounded border-gray-300 accent-blue-500 cursor-pointer mt-1 flex-shrink-0">
          <div class="w-14 h-14 ${c.bgLight} ${c.text} rounded-2xl flex items-center justify-center flex-shrink-0">
            <i class="fa-solid ${ex.icon} text-xl ${ex.animation}"></i>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap mb-1">
              <h4 class="font-bold text-gray-900 ${isChecked ? 'line-through' : ''}">${ex.name}</h4>
              <span class="${c.bgLight} ${c.text} text-xs font-medium px-2 py-0.5 rounded-full border ${c.border}">${ex.muscle}</span>
            </div>
            <div class="flex items-center gap-3 text-sm text-gray-600 mb-3">
              <span><i class="fa-solid fa-layer-group mr-1 text-gray-400"></i>${ex.sets} series</span>
              <span><i class="fa-solid fa-repeat mr-1 text-gray-400"></i>${ex.reps} reps</span>
              <span><i class="fa-solid fa-hourglass-half mr-1 text-gray-400"></i>${ex.rest} descanso</span>
            </div>
            <p class="text-sm text-gray-500 leading-relaxed">${ex.tips || ''}</p>
          </div>
          <button onclick="openDemoById('${registerExercise(ex, color)}')"
            class="flex-shrink-0 ${c.bgLight} ${c.text} border ${c.border} px-3 py-2 rounded-2xl text-sm font-bold hover:shadow-md transition-all flex items-center gap-1.5">
            <i class="fa-solid fa-circle-play text-xs"></i>
            <span class="hidden sm:inline">¿Cómo se hace?</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderTreadmillCard(tm, dayId) {
  const checkId = `${dayId}_treadmill`;
  const isChecked = exerciseChecks[checkId] || false;

  return `
    <div class="bg-white rounded-xl border shadow-sm exercise-card overflow-hidden border-dashed border-2 border-red-200 ${isChecked ? 'opacity-60' : ''}">
      <div class="p-4">
        <div class="flex items-start gap-4">
          <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCheck('${checkId}', '${dayId}')"
            class="w-5 h-5 rounded border-gray-300 accent-red-500 cursor-pointer mt-1 flex-shrink-0">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <h4 class="font-bold text-gray-900 ${isChecked ? 'line-through' : ''}">${tm.name}</h4>
              <span class="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-0.5 rounded-full border border-yellow-200">Opcional</span>
            </div>
            <div class="flex items-center gap-3 text-sm text-gray-600 mb-3">
              <span><i class="fa-solid fa-clock mr-1 text-gray-400"></i>${tm.duration}</span>
              <span><i class="fa-solid fa-gauge-high mr-1 text-gray-400"></i>5-6 km/h</span>
            </div>
            <p class="text-sm text-gray-500">${tm.tips}</p>
          </div>
          <button onclick="openDemoById('${registerExercise(tm, 'orange')}')"
            class="flex-shrink-0 bg-red-50 text-red-600 border border-red-200 px-3 py-2 rounded-xl text-sm font-medium hover:shadow-md transition-all">
            <i class="fa-solid fa-circle-play mr-1"></i>¿Cómo?
          </button>
        </div>
      </div>
    </div>
  `;
}

// ==================== EXERCISE CHECKS ====================

function toggleCheck(checkId, dayId) {
  exerciseChecks[checkId] = !exerciseChecks[checkId];
  saveState();
  updateProgress(dayId);
}

function updateProgress(dayId) {
  const routine = ROUTINES[dayId];
  if (!routine) return;

  let total = routine.warmup.length + routine.exercises.length + routine.stretching.length;
  if (routine.treadmill) total += 1;

  let checked = 0;
  routine.warmup.forEach((_, i) => { if (exerciseChecks[`${dayId}_warmup_${i}`]) checked++; });
  routine.exercises.forEach((_, i) => { if (exerciseChecks[`${dayId}_ex_${i}`]) checked++; });
  routine.stretching.forEach((_, i) => { if (exerciseChecks[`${dayId}_stretch_${i}`]) checked++; });
  if (routine.treadmill && exerciseChecks[`${dayId}_treadmill`]) checked++;

  const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
  const bar = document.getElementById(`progressBar-${dayId}`);
  const text = document.getElementById(`progressText-${dayId}`);
  if (bar) bar.style.width = pct + '%';
  if (text) text.textContent = pct + '%';
}

function resetChecks(dayId) {
  Object.keys(exerciseChecks).forEach(key => {
    if (key.startsWith(dayId)) delete exerciseChecks[key];
  });
  saveState();
}

// ==================== DEMO MODAL ====================

function openDemoById(id) {
  const entry = _exRegistry[id];
  if (!entry) return;
  openDemoModal(entry.exercise, entry.color);
}

function openDemoModal(exercise, color) {
  const modal = document.getElementById('demoModal');
  const content = document.getElementById('demoModalContent');
  const c = COLOR_MAP[color] || COLOR_MAP.blue;

  content.innerHTML = `
    <div class="bg-gradient-to-br ${c.gradient} p-5 sm:p-6 text-white rounded-t-[2rem] sm:rounded-t-[2rem]">
      <div class="flex items-center justify-between mb-4">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-white/70 font-bold mb-1">Guía visual</p>
          <h3 class="text-xl font-extrabold leading-tight">${exercise.name}</h3>
        </div>
        <button onclick="closeDemoModal()" class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      ${exercise.muscle ? `<span class="bg-white/20 text-sm px-3 py-1 rounded-full">${exercise.muscle}</span>` : ''}
      ${exercise.duration ? `<span class="bg-white/20 text-sm px-3 py-1 rounded-full">${exercise.duration}</span>` : ''}
    </div>
    <div class="p-5 sm:p-6">
      <!-- Animated demo icon -->
      <div class="demo-icon-container ${c.bgLight} mb-5">
        <span class="demo-stage-label">Animación de referencia</span>
        <i class="fa-solid ${exercise.icon} text-6xl sm:text-7xl ${c.text} ${exercise.animation}"></i>
      </div>

      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3 mb-5">
        <p class="text-xs text-slate-500 leading-relaxed">
          <i class="fa-solid fa-circle-info text-slate-400 mr-1"></i>
          Esta animación es una guía visual simple para recordar el patrón del movimiento. Para ejercicios principales también puedes abrir el video de YouTube.
        </p>
      </div>

      ${exercise.sets ? `
      <div class="flex items-center justify-center gap-4 mb-6">
        <div class="text-center ${c.bgLight} rounded-xl px-4 py-2">
          <p class="text-xs text-gray-500">Series</p>
          <p class="text-xl font-bold ${c.text}">${exercise.sets}</p>
        </div>
        <div class="text-center ${c.bgLight} rounded-xl px-4 py-2">
          <p class="text-xs text-gray-500">Reps</p>
          <p class="text-xl font-bold ${c.text}">${exercise.reps}</p>
        </div>
        <div class="text-center ${c.bgLight} rounded-xl px-4 py-2">
          <p class="text-xs text-gray-500">Descanso</p>
          <p class="text-xl font-bold ${c.text}">${exercise.rest}</p>
        </div>
      </div>` : ''}

      <h4 class="font-bold text-gray-900 mb-3">
        <i class="fa-solid fa-list-ol mr-2 ${c.text}"></i>Cómo realizarlo
      </h4>
      <ol class="space-y-3 mb-6">
        ${exercise.instructions.map((step, i) => `
          <li class="flex gap-3">
            <span class="flex-shrink-0 w-7 h-7 ${c.bgMed} ${c.text} rounded-full flex items-center justify-center text-sm font-bold">${i + 1}</span>
            <span class="text-gray-700 text-sm leading-relaxed pt-1">${step}</span>
          </li>
        `).join('')}
      </ol>

      ${exercise.tips ? `
      <div class="${c.bgLight} border ${c.border} rounded-xl p-4 mb-6">
        <p class="text-sm font-semibold ${c.text} mb-1"><i class="fa-solid fa-lightbulb mr-1"></i>Consejo</p>
        <p class="text-sm text-gray-700">${exercise.tips}</p>
      </div>` : ''}

      ${exercise.youtube ? `
      <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.youtube)}" target="_blank" rel="noopener"
        class="flex items-center justify-center gap-2 w-full bg-red-500 text-white py-3 rounded-xl font-medium hover:bg-red-600 transition">
        <i class="fa-brands fa-youtube text-lg"></i>Ver video tutorial en YouTube
      </a>` : `
      <div class="flex items-center justify-center gap-2 w-full bg-slate-100 text-slate-600 py-3 rounded-xl font-medium">
        <i class="fa-solid fa-eye text-sm"></i>Guía visual disponible en la animación superior
      </div>`}
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('show');
}

function closeDemoModal() {
  const modal = document.getElementById('demoModal');
  modal.classList.add('hidden');
  modal.classList.remove('show');
}

// ==================== LOG MODAL ====================

function openLogModal(dayId) {
  const modal = document.getElementById('logModal');
  const content = document.getElementById('logModalContent');
  const routine = ROUTINES[dayId];
  const c = COLOR_MAP[routine.color];
  const today = new Date().toISOString().split('T')[0];

  content.innerHTML = `
    <div class="flex items-center justify-between mb-6">
      <div>
        <h3 class="text-xl font-bold text-gray-900">Registrar Sesión</h3>
        <p class="text-sm text-gray-500">${getDayLabel(dayId)}</p>
      </div>
      <button onclick="closeLogModal()" class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
        <i class="fa-solid fa-xmark text-gray-500"></i>
      </button>
    </div>

    <form id="logForm" onsubmit="submitLog(event, '${dayId}')">
      <div class="space-y-4">
        <!-- Date -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            <i class="fa-solid fa-calendar mr-1 text-gray-400"></i>Fecha
          </label>
          <input type="date" name="date" value="${today}" required
            class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
        </div>

        <!-- Apple Watch Header -->
        <div class="flex items-center gap-2 pt-2">
          <div class="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
            <i class="fa-brands fa-apple text-white text-sm"></i>
          </div>
          <div>
            <p class="font-semibold text-gray-900 text-sm">Datos del Apple Watch</p>
            <p class="text-xs text-gray-500">Ingresa los datos de tu sesión de Fitness</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <!-- Active Calories -->
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">
              <i class="fa-solid fa-fire text-orange-400 mr-1"></i>Kcal Activas
            </label>
            <input type="number" name="activeCalories" placeholder="Ej: 280" min="0" step="1"
              class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
          </div>
          <!-- Total Calories -->
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">
              <i class="fa-solid fa-fire-flame-curved text-red-400 mr-1"></i>Kcal Totales
            </label>
            <input type="number" name="totalCalories" placeholder="Ej: 450" min="0" step="1"
              class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
          </div>
          <!-- Avg Heart Rate -->
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">
              <i class="fa-solid fa-heart-pulse text-red-500 mr-1"></i>FC Promedio
            </label>
            <input type="number" name="avgHeartRate" placeholder="Ej: 120" min="30" max="220" step="1"
              class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
          </div>
          <!-- Max Heart Rate -->
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">
              <i class="fa-solid fa-heart text-red-600 mr-1"></i>FC Máxima
            </label>
            <input type="number" name="maxHeartRate" placeholder="Ej: 155" min="30" max="220" step="1"
              class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
          </div>
          <!-- Duration -->
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">
              <i class="fa-solid fa-stopwatch text-blue-500 mr-1"></i>Duración (min)
            </label>
            <input type="number" name="duration" placeholder="Ej: 45" min="1" max="300" step="1"
              class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
          </div>
          <!-- Distance (only for day3) -->
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">
              <i class="fa-solid fa-route text-green-500 mr-1"></i>Distancia (km)
            </label>
            <input type="number" name="distance" placeholder="Ej: 1.5" min="0" step="0.1"
              class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none">
          </div>
        </div>

        ${dayId === 'day3' ? `
        <div class="flex items-center gap-3 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
          <input type="checkbox" name="didTreadmill" id="didTreadmill" class="w-4 h-4 accent-orange-500">
          <label for="didTreadmill" class="text-sm text-gray-700">
            <i class="fa-solid fa-person-running text-orange-500 mr-1"></i>Completé los 20 min de caminadora
          </label>
        </div>` : ''}

        <!-- Notes -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            <i class="fa-solid fa-pen mr-1 text-gray-400"></i>Notas (opcional)
          </label>
          <textarea name="notes" rows="2" placeholder="¿Cómo te sentiste? ¿Alguna observación?"
            class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:${c.ring} focus:border-transparent outline-none resize-none"></textarea>
        </div>

        <!-- Perceived effort -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            <i class="fa-solid fa-gauge mr-1 text-gray-400"></i>Esfuerzo percibido
          </label>
          <div class="flex gap-2">
            ${[1,2,3,4,5].map(n => `
              <label class="flex-1 cursor-pointer">
                <input type="radio" name="effort" value="${n}" class="hidden peer">
                <div class="peer-checked:${c.bg} peer-checked:text-white peer-checked:border-transparent
                  text-center py-2 rounded-xl border-2 border-gray-200 text-sm font-medium text-gray-600
                  hover:border-gray-300 transition">
                  ${n === 1 ? '😌' : n === 2 ? '🙂' : n === 3 ? '😊' : n === 4 ? '😤' : '🔥'}<br>
                  <span class="text-xs">${n === 1 ? 'Fácil' : n === 2 ? 'Leve' : n === 3 ? 'Medio' : n === 4 ? 'Duro' : 'Máximo'}</span>
                </div>
              </label>`).join('')}
          </div>
        </div>
      </div>

      <button type="submit"
        class="w-full mt-6 bg-gradient-to-r ${c.gradient} text-white py-3 rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all">
        <i class="fa-solid fa-floppy-disk mr-2"></i>Guardar Registro
      </button>
    </form>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('show');
}

function closeLogModal() {
  const modal = document.getElementById('logModal');
  modal.classList.add('hidden');
  modal.classList.remove('show');
}

function submitLog(event, dayId) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);

  const log = {
    id: Date.now(),
    date: formData.get('date'),
    day: dayId,
    activeCalories: formData.get('activeCalories') || '',
    totalCalories: formData.get('totalCalories') || '',
    avgHeartRate: formData.get('avgHeartRate') || '',
    maxHeartRate: formData.get('maxHeartRate') || '',
    duration: formData.get('duration') || '',
    distance: formData.get('distance') || '',
    didTreadmill: formData.get('didTreadmill') === 'on',
    notes: formData.get('notes') || '',
    effort: formData.get('effort') || ''
  };

  workoutLogs.push(log);
  resetChecks(dayId);
  saveState();
  closeLogModal();
  showToast('¡Sesión registrada exitosamente! 💪');

  if (currentTab === 'dashboard') renderDashboard(document.getElementById('mainContent'));
  else if (currentTab === 'history') renderHistory(document.getElementById('mainContent'));
  else renderDay(document.getElementById('mainContent'), currentTab);
}

// ==================== HISTORY ====================

function renderHistory(container) {
  const stats = getStats();
  const sorted = workoutLogs.slice().sort((a, b) => new Date(a.date) - new Date(b.date));

  // Trend helpers
  function trend(arr) {
    if (arr.length < 2) return { direction: 'neutral', pct: 0 };
    const half = Math.floor(arr.length / 2);
    const first = arr.slice(0, half);
    const second = arr.slice(half);
    const avg1 = first.reduce((s, v) => s + v, 0) / first.length;
    const avg2 = second.reduce((s, v) => s + v, 0) / second.length;
    if (avg1 === 0) return { direction: avg2 > 0 ? 'up' : 'neutral', pct: 0 };
    const pct = Math.round(((avg2 - avg1) / avg1) * 100);
    return { direction: pct > 0 ? 'up' : pct < 0 ? 'down' : 'neutral', pct: Math.abs(pct) };
  }
  const calTrend = trend(sorted.filter(l => Number(l.activeCalories)).map(l => Number(l.activeCalories)));
  const hrTrend = trend(sorted.filter(l => Number(l.avgHeartRate)).map(l => Number(l.avgHeartRate)));
  const durTrend = trend(sorted.filter(l => Number(l.duration)).map(l => Number(l.duration)));

  function trendBadge(t, upIsGood = true) {
    if (t.direction === 'neutral') return '<span class="text-xs text-gray-400">—</span>';
    const good = (t.direction === 'up' && upIsGood) || (t.direction === 'down' && !upIsGood);
    const icon = t.direction === 'up' ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down';
    const color = good ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50';
    return `<span class="${color} text-xs font-bold px-2 py-0.5 rounded-full"><i class="fa-solid ${icon} mr-1"></i>${t.pct}%</span>`;
  }

  // Per-day counters
  const dayCounts = { day1: 0, day2: 0, day3: 0 };
  workoutLogs.forEach(l => { if (dayCounts[l.day] !== undefined) dayCounts[l.day]++; });

  container.innerHTML = `
    <div class="fade-in">
      <!-- Header -->
      <div class="hero-card bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-800 p-6 text-white mb-5 shadow-xl">
        <div class="flex items-center justify-between mb-3">
          <div>
            <p class="text-xs uppercase tracking-[0.2em] text-white/60 font-bold">Seguimiento</p>
            <h2 class="text-2xl font-extrabold tracking-tight">Base de Datos</h2>
          </div>
          ${workoutLogs.length > 0 ? `
          <div class="flex gap-2">
            <button onclick="exportToCSV()" class="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-4 py-2 rounded-xl transition backdrop-blur-sm">
              <i class="fa-solid fa-file-csv mr-1"></i>Exportar CSV
            </button>
            <button onclick="exportToJSON()" class="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-4 py-2 rounded-xl transition backdrop-blur-sm">
              <i class="fa-solid fa-code mr-1"></i>JSON
            </button>
          </div>` : ''}
        </div>
        <p class="text-sm text-white/70">${workoutLogs.length} sesiones registradas · Todo se guarda en este dispositivo (localStorage)</p>
      </div>

      ${workoutLogs.length > 0 ? `

      <!-- Stat cards with trends -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div class="premium-card rounded-[1.5rem] p-4 stat-card text-center">
          <i class="fa-solid fa-calendar-check text-blue-500 text-xl mb-1"></i>
          <p class="text-2xl font-extrabold text-gray-900">${stats.total}</p>
          <p class="text-xs text-gray-500 mb-1">Sesiones</p>
          <span class="text-emerald-600 bg-emerald-50 text-xs font-bold px-2 py-0.5 rounded-full">${stats.thisWeek} esta semana</span>
        </div>
        <div class="premium-card rounded-[1.5rem] p-4 stat-card text-center">
          <i class="fa-solid fa-fire text-orange-500 text-xl mb-1"></i>
          <p class="text-2xl font-extrabold text-gray-900">${stats.totalActive.toLocaleString()}</p>
          <p class="text-xs text-gray-500 mb-1">Kcal Activas</p>
          ${trendBadge(calTrend, true)}
        </div>
        <div class="premium-card rounded-[1.5rem] p-4 stat-card text-center">
          <i class="fa-solid fa-heart-pulse text-red-500 text-xl mb-1"></i>
          <p class="text-2xl font-extrabold text-gray-900">${stats.avgHR || '—'}</p>
          <p class="text-xs text-gray-500 mb-1">FC Promedio</p>
          ${trendBadge(hrTrend, false)}
        </div>
        <div class="premium-card rounded-[1.5rem] p-4 stat-card text-center">
          <i class="fa-solid fa-clock text-purple-500 text-xl mb-1"></i>
          <p class="text-2xl font-extrabold text-gray-900">${stats.totalMin}</p>
          <p class="text-xs text-gray-500 mb-1">Min Totales</p>
          ${trendBadge(durTrend, true)}
        </div>
      </div>

      <!-- Day distribution -->
      <div class="premium-card rounded-[1.5rem] p-4 mb-5">
        <h3 class="text-sm font-bold text-gray-900 mb-3"><i class="fa-solid fa-chart-pie mr-2 text-gray-400"></i>Distribución por día</h3>
        <div class="grid grid-cols-3 gap-3">
          <div class="text-center">
            <div class="w-full bg-blue-100 rounded-full h-2 mb-2"><div class="bg-blue-500 h-2 rounded-full" style="width:${stats.total ? Math.round(dayCounts.day1/stats.total*100) : 0}%"></div></div>
            <p class="text-xs font-bold text-blue-600">Push · ${dayCounts.day1}</p>
          </div>
          <div class="text-center">
            <div class="w-full bg-emerald-100 rounded-full h-2 mb-2"><div class="bg-emerald-500 h-2 rounded-full" style="width:${stats.total ? Math.round(dayCounts.day2/stats.total*100) : 0}%"></div></div>
            <p class="text-xs font-bold text-emerald-600">Piernas · ${dayCounts.day2}</p>
          </div>
          <div class="text-center">
            <div class="w-full bg-orange-100 rounded-full h-2 mb-2"><div class="bg-orange-500 h-2 rounded-full" style="width:${stats.total ? Math.round(dayCounts.day3/stats.total*100) : 0}%"></div></div>
            <p class="text-xs font-bold text-orange-600">Pull · ${dayCounts.day3}</p>
          </div>
        </div>
      </div>

      <!-- Charts -->
      <div class="premium-card rounded-[1.5rem] p-5 mb-5">
        <h3 class="font-bold text-gray-900 mb-4">
          <i class="fa-solid fa-chart-line mr-2 text-gray-400"></i>Evolución de Calorías Activas
        </h3>
        <div class="chart-container"><canvas id="caloriesChart"></canvas></div>
      </div>

      <div class="premium-card rounded-[1.5rem] p-5 mb-5">
        <h3 class="font-bold text-gray-900 mb-4">
          <i class="fa-solid fa-heart-pulse mr-2 text-red-400"></i>Evolución de Frecuencia Cardíaca
        </h3>
        <div class="chart-container"><canvas id="heartRateChart"></canvas></div>
      </div>

      <div class="premium-card rounded-[1.5rem] p-5 mb-5">
        <h3 class="font-bold text-gray-900 mb-4">
          <i class="fa-solid fa-stopwatch mr-2 text-blue-400"></i>Duración por sesión (min)
        </h3>
        <div class="chart-container"><canvas id="durationChart"></canvas></div>
      </div>

      <!-- Data table -->
      <div class="premium-card rounded-[1.5rem] overflow-hidden mb-5">
        <div class="flex items-center justify-between p-4 border-b">
          <h3 class="font-bold text-gray-900 text-sm"><i class="fa-solid fa-table mr-2 text-gray-400"></i>Tabla de registros</h3>
          ${workoutLogs.length > 0 ? `
          <button onclick="confirmClearHistory()" class="text-xs text-red-500 hover:text-red-700 font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition">
            <i class="fa-solid fa-trash mr-1"></i>Borrar todo
          </button>` : ''}
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs sm:text-sm">
            <thead>
              <tr class="bg-slate-50 text-left text-gray-500">
                <th class="px-4 py-2.5 font-semibold">Fecha</th>
                <th class="px-4 py-2.5 font-semibold">Día</th>
                <th class="px-4 py-2.5 font-semibold text-right">Kcal Act.</th>
                <th class="px-4 py-2.5 font-semibold text-right">FC Prom.</th>
                <th class="px-4 py-2.5 font-semibold text-right">FC Máx.</th>
                <th class="px-4 py-2.5 font-semibold text-right">Min</th>
                <th class="px-4 py-2.5 font-semibold text-right">Km</th>
                <th class="px-4 py-2.5 font-semibold text-center">Esfuerzo</th>
                <th class="px-4 py-2.5"></th>
              </tr>
            </thead>
            <tbody>
              ${workoutLogs.slice().reverse().map(log => {
                const ec = COLOR_MAP[getDayColor(log.day)];
                const effortEmoji = { '1': '😌', '2': '🙂', '3': '😊', '4': '😤', '5': '🔥' };
                return `
                <tr class="border-t border-gray-100 hover:bg-gray-50 transition">
                  <td class="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">${formatDate(log.date)}</td>
                  <td class="px-4 py-3"><span class="${ec.bgLight} ${ec.text} text-xs font-bold px-2 py-0.5 rounded-full">${getDayLabel(log.day).split('—')[0].trim()}</span></td>
                  <td class="px-4 py-3 text-right font-bold text-orange-600">${log.activeCalories || '—'}</td>
                  <td class="px-4 py-3 text-right font-bold text-red-500">${log.avgHeartRate || '—'}</td>
                  <td class="px-4 py-3 text-right text-rose-500">${log.maxHeartRate || '—'}</td>
                  <td class="px-4 py-3 text-right text-blue-600">${log.duration || '—'}</td>
                  <td class="px-4 py-3 text-right text-green-600">${log.distance || '—'}</td>
                  <td class="px-4 py-3 text-center text-lg">${effortEmoji[log.effort] || '—'}</td>
                  <td class="px-4 py-3 text-right">
                    <button onclick="deleteLog(${log.id})" class="text-gray-300 hover:text-red-500 transition" title="Eliminar">
                      <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Expanded cards for mobile detail -->
      <h3 class="font-bold text-gray-900 mb-3 sm:hidden">
        <i class="fa-solid fa-list mr-2 text-gray-400"></i>Detalle de sesiones
      </h3>
      <div class="space-y-3 sm:hidden">
        ${workoutLogs.slice().reverse().map(log => renderLogEntry(log)).join('')}
      </div>

      ` : `
      <div class="premium-card rounded-[1.5rem] p-12 text-center">
        <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="fa-solid fa-clipboard-list text-3xl text-gray-300"></i>
        </div>
        <h3 class="text-lg font-semibold text-gray-700 mb-2">Aún no hay registros</h3>
        <p class="text-gray-500 mb-4">Completa tu primera sesión de ejercicio para comenzar a ver tu progreso y evolución</p>
        <button onclick="switchTab('day1')"
          class="bg-blue-500 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-600 transition">
          <i class="fa-solid fa-play mr-2"></i>Comenzar Día 1
        </button>
      </div>`}
    </div>
  `;

  if (workoutLogs.length > 0) {
    renderCharts();
  }
}

function renderLogEntry(log) {
  const c = COLOR_MAP[getDayColor(log.day)];
  const effortEmoji = { '1': '😌', '2': '🙂', '3': '😊', '4': '😤', '5': '🔥' };

  return `
    <div class="bg-white rounded-xl border shadow-sm overflow-hidden">
      <div class="p-4">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 ${c.bgMed} rounded-lg flex items-center justify-center">
              <i class="fa-solid fa-dumbbell ${c.text}"></i>
            </div>
            <div>
              <p class="font-bold text-gray-900">${getDayLabel(log.day)}</p>
              <p class="text-sm text-gray-500">${formatDate(log.date)}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            ${log.effort ? `<span class="text-xl">${effortEmoji[log.effort] || ''}</span>` : ''}
            <button onclick="deleteLog(${log.id})" class="text-gray-400 hover:text-red-500 transition p-1" title="Eliminar">
              <i class="fa-solid fa-trash-can text-sm"></i>
            </button>
          </div>
        </div>
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
          <div class="bg-orange-50 rounded-lg p-2">
            <p class="text-xs text-gray-500">Kcal Act.</p>
            <p class="font-bold text-orange-600">${log.activeCalories || '—'}</p>
          </div>
          <div class="bg-red-50 rounded-lg p-2">
            <p class="text-xs text-gray-500">Kcal Tot.</p>
            <p class="font-bold text-red-600">${log.totalCalories || '—'}</p>
          </div>
          <div class="bg-pink-50 rounded-lg p-2">
            <p class="text-xs text-gray-500">FC Prom.</p>
            <p class="font-bold text-pink-600">${log.avgHeartRate || '—'}</p>
          </div>
          <div class="bg-rose-50 rounded-lg p-2">
            <p class="text-xs text-gray-500">FC Máx.</p>
            <p class="font-bold text-rose-600">${log.maxHeartRate || '—'}</p>
          </div>
          <div class="bg-blue-50 rounded-lg p-2">
            <p class="text-xs text-gray-500">Duración</p>
            <p class="font-bold text-blue-600">${log.duration ? log.duration + ' min' : '—'}</p>
          </div>
          <div class="bg-green-50 rounded-lg p-2">
            <p class="text-xs text-gray-500">Distancia</p>
            <p class="font-bold text-green-600">${log.distance ? log.distance + ' km' : '—'}</p>
          </div>
        </div>
        ${log.didTreadmill ? `
        <div class="mt-2 flex items-center gap-2 text-sm text-orange-600 bg-orange-50 rounded-lg px-3 py-1.5">
          <i class="fa-solid fa-person-running"></i>Completó caminadora (20 min)
        </div>` : ''}
        ${log.notes ? `
        <div class="mt-2 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
          <i class="fa-solid fa-pen text-gray-400 mr-1"></i>${log.notes}
        </div>` : ''}
      </div>
    </div>
  `;
}

function deleteLog(logId) {
  if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
    workoutLogs = workoutLogs.filter(l => l.id !== logId);
    saveState();
    renderHistory(document.getElementById('mainContent'));
    showToast('Registro eliminado');
  }
}

function confirmClearHistory() {
  if (confirm('¿Estás seguro de que deseas eliminar TODOS los registros? Esta acción no se puede deshacer.')) {
    workoutLogs = [];
    exerciseChecks = {};
    saveState();
    renderHistory(document.getElementById('mainContent'));
    showToast('Historial limpiado');
  }
}

// ==================== EXPORT ====================

function exportToCSV() {
  if (workoutLogs.length === 0) return;
  const headers = ['Fecha', 'Día', 'Kcal Activas', 'Kcal Totales', 'FC Promedio', 'FC Máxima', 'Duración (min)', 'Distancia (km)', 'Caminadora', 'Esfuerzo', 'Notas'];
  const rows = workoutLogs.map(l => [
    l.date,
    getDayLabel(l.day),
    l.activeCalories || '',
    l.totalCalories || '',
    l.avgHeartRate || '',
    l.maxHeartRate || '',
    l.duration || '',
    l.distance || '',
    l.didTreadmill ? 'Sí' : 'No',
    l.effort || '',
    (l.notes || '').replace(/"/g, '""')
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${c}"`).join(','))].join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FitTrack_Registros_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Archivo CSV descargado');
}

function exportToJSON() {
  if (workoutLogs.length === 0) return;
  const data = JSON.stringify(workoutLogs, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FitTrack_Registros_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Archivo JSON descargado');
}

// ==================== CHARTS ====================

let chartInstances = [];

function renderCharts() {
  if (workoutLogs.length === 0) return;

  // Destroy old charts
  chartInstances.forEach(c => c.destroy());
  chartInstances = [];

  const sorted = workoutLogs.slice().sort((a, b) => new Date(a.date) - new Date(b.date));

  const labels = sorted.map(l => {
    const d = new Date(l.date);
    return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
  });

  const colorForLog = (log) => {
    const map = { day1: '#3b82f6', day2: '#10b981', day3: '#f97316' };
    return map[log.day] || '#6b7280';
  };

  const chartOpts = (extra = {}) => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: { intersect: false, mode: 'index' },
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } }, ...extra },
    scales: {
      y: { beginAtZero: false, grid: { color: '#f1f5f9' }, ticks: { font: { size: 11 } } },
      x: { grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 45 } }
    }
  });

  // Calories chart
  const calCtx = document.getElementById('caloriesChart');
  if (calCtx) {
    chartInstances.push(new Chart(calCtx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Kcal Activas',
          data: sorted.map(l => Number(l.activeCalories) || 0),
          backgroundColor: sorted.map(l => colorForLog(l) + '80'),
          borderColor: sorted.map(l => colorForLog(l)),
          borderWidth: 2,
          borderRadius: 8
        }]
      },
      options: { ...chartOpts({ legend: { display: false } }), scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } } }
    }));
  }

  // Heart rate chart
  const hrCtx = document.getElementById('heartRateChart');
  if (hrCtx) {
    chartInstances.push(new Chart(hrCtx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'FC Promedio',
            data: sorted.map(l => Number(l.avgHeartRate) || null),
            borderColor: '#ef4444',
            backgroundColor: '#ef444420',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#ef4444'
          },
          {
            label: 'FC Máxima',
            data: sorted.map(l => Number(l.maxHeartRate) || null),
            borderColor: '#f97316',
            backgroundColor: 'transparent',
            borderDash: [5, 5],
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#f97316'
          }
        ]
      },
      options: chartOpts()
    }));
  }

  // Duration chart
  const durCtx = document.getElementById('durationChart');
  if (durCtx) {
    chartInstances.push(new Chart(durCtx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Duración (min)',
          data: sorted.map(l => Number(l.duration) || null),
          borderColor: '#3b82f6',
          backgroundColor: '#3b82f620',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: sorted.map(l => colorForLog(l))
        }]
      },
      options: chartOpts()
    }));
  }
}

// ==================== INACTIVITY ALERT ====================

let _alertShownKey = 'fittrack_alert_shown';

function showInactivityAlert(stats) {
  // Only show once per day
  const today = new Date().toISOString().slice(0, 10);
  if (localStorage.getItem(_alertShownKey) === today) return;
  localStorage.setItem(_alertShownKey, today);

  const modal = document.getElementById('alertModal');
  const content = document.getElementById('alertModalContent');

  const daysTxt = stats.daysSinceLast < 999 ? `${stats.daysSinceLast} día${stats.daysSinceLast > 1 ? 's' : ''}` : 'mucho tiempo';
  const motivationalPhrases = [
    '¡Tu cuerpo te lo va a agradecer!',
    'Aunque sean 15 minutitos, todo cuenta.',
    'El mejor ejercicio es el que sí se hace.',
    '¡Cada paso cuenta, vamos a movernos!',
    'La constancia es lo que da resultados.'
  ];
  const phrase = motivationalPhrases[Math.floor(Math.random() * motivationalPhrases.length)];

  content.innerHTML = `
    <div class="p-6 sm:p-8 text-center">
      <div class="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
        <i class="fa-solid fa-heart-crack text-red-500 text-3xl"></i>
      </div>
      <h2 class="text-2xl font-extrabold text-gray-900 mb-2">¡Papá, te extrañamos!</h2>
      <p class="text-gray-600 mb-4">
        Llevas <strong class="text-red-600">${daysTxt}</strong> sin hacer ejercicio.
        ${stats.thisWeek === 0 ? '<br>No has tenido ninguna sesión esta semana.' : ''}
      </p>
      <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5">
        <p class="text-amber-800 font-medium"><i class="fa-solid fa-lightbulb mr-2 text-amber-500"></i>${phrase}</p>
      </div>
      <p class="text-sm text-gray-500 mb-6">Tu salud es lo más importante. ¿Qué te parece si hacemos una sesión rápida?</p>
      <div class="flex flex-col sm:flex-row gap-3">
        <button onclick="closeAlertModal(); switchTab('${getNextDay()}')"
          class="flex-1 bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3.5 rounded-2xl font-bold text-lg hover:shadow-lg transition-all">
          <i class="fa-solid fa-play mr-2"></i>¡Vamos a entrenar!
        </button>
        <button onclick="closeAlertModal()"
          class="flex-1 bg-gray-100 text-gray-600 py-3.5 rounded-2xl font-semibold hover:bg-gray-200 transition-all">
          Ahora no
        </button>
      </div>
    </div>
  `;

  modal.classList.add('show');
}

function closeAlertModal() {
  document.getElementById('alertModal').classList.remove('show');
}

// ==================== CLICK OUTSIDE MODALS ====================

document.getElementById('demoModal').addEventListener('click', function(e) {
  if (e.target === this) closeDemoModal();
});
document.getElementById('logModal').addEventListener('click', function(e) {
  if (e.target === this) closeLogModal();
});
document.getElementById('alertModal').addEventListener('click', function(e) {
  if (e.target === this) closeAlertModal();
});

// Keyboard escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeDemoModal();
    closeLogModal();
    closeAlertModal();
  }
});

// ==================== INIT ====================

function init() {
  renderTabs();
  renderContent();
}

document.addEventListener('DOMContentLoaded', init);
