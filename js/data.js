// ============================================================
//  SONNENSYSTEM · Datenbasis
//  Physikalische Daten: NASA Planetary Fact Sheet / JPL
//  Texturen: Solar System Scope (CC BY 4.0)
// ============================================================

export const AU_KM = 149597870.7;

// JPL approximate Keplerian elements (1800–2050), rates per century
export const KEPLER = {
  mercury: { a:0.38709927, aDot:0.00000037, e:0.20563593, eDot:0.00001906, I:7.00497902, IDot:-0.00594749, L:252.25032350, LDot:149472.67411175, peri:77.45779628, periDot:0.16047689, node:48.33076593, nodeDot:-0.12534081 },
  venus:   { a:0.72333566, aDot:0.00000390, e:0.00677672, eDot:-0.00004107, I:3.39467605, IDot:-0.00078890, L:181.97909950, LDot:58517.81538729, peri:131.60246718, periDot:0.00268329, node:76.67984255, nodeDot:-0.27769418 },
  earth:   { a:1.00000261, aDot:0.00000562, e:0.01671123, eDot:-0.00004392, I:-0.00001531, IDot:-0.01294668, L:100.46457166, LDot:35999.37244981, peri:102.93768193, periDot:0.32327364, node:0, nodeDot:0 },
  mars:    { a:1.52371034, aDot:0.00001847, e:0.09339410, eDot:0.00007882, I:1.84969142, IDot:-0.00813131, L:-4.55343205, LDot:19140.30268499, peri:-23.94362959, periDot:0.44441088, node:49.55953891, nodeDot:-0.29257343 },
  jupiter: { a:5.20288700, aDot:-0.00011607, e:0.04838624, eDot:-0.00013253, I:1.30439695, IDot:-0.00183714, L:34.39644051, LDot:3034.74612775, peri:14.72847983, periDot:0.21252668, node:100.47390909, nodeDot:-0.20469106 },
  saturn:  { a:9.53667594, aDot:-0.00125060, e:0.05386179, eDot:-0.00050991, I:2.48599187, IDot:0.00193609, L:49.95424423, LDot:1222.49362201, peri:92.59887831, periDot:-0.41897216, node:113.66242448, nodeDot:-0.28867794 },
  uranus:  { a:19.18916464, aDot:-0.00196176, e:0.04725744, eDot:-0.00004397, I:0.77263783, IDot:-0.00242939, L:313.23810451, LDot:428.48202785, peri:170.95427630, periDot:0.40805281, node:74.01692503, nodeDot:-0.00508664 },
  neptune: { a:30.06992276, aDot:0.00026291, e:0.00859048, eDot:0.00005105, I:1.77004347, IDot:0.00035372, L:-55.12002969, LDot:218.45945325, peri:44.96476227, periDot:-0.32241464, node:131.78422574, nodeDot:-0.01049845 },
  pluto:   { a:39.48211675, aDot:-0.00031596, e:0.24882730, eDot:0.00005170, I:17.14001206, IDot:0.00004818, L:238.92903833, LDot:145.20780515, peri:224.06891629, periDot:-0.04062942, node:110.30393684, nodeDot:-0.01183482 }
};

// Display radius mapping (compressed but proportional feel)
export const dispRadius = (rAU) => 34 * Math.pow(rAU, 0.58);
export const dispSize = (rEarth) => 2.0 * Math.pow(rEarth, 0.42);

export const BODIES = {
  sun: {
    id: 'sun', name: 'Sonne', type: 'Stern', subtitle: 'Das Herz unseres Systems',
    color: '#ffb347', radiusE: 109.2, texture: 'textures/2k_sun.jpg',
    desc: 'Die Sonne ist ein Gelber Zwerg der Spektralklasse G2V und enthält 99,86 % der gesamten Masse des Sonnensystems. In ihrem Kern verschmelzen jede Sekunde rund 600 Millionen Tonnen Wasserstoff zu Helium – die Energie, die alles Leben auf der Erde möglich macht.',
    stats: [
      ['Durchmesser', '1.392.700 km'], ['Masse', '1,989 × 10³⁰ kg'],
      ['Oberfläche', '5.505 °C'], ['Kern', '~15 Mio. °C'],
      ['Rotation', '25,4 Tage (Äquator)'], ['Alter', '4,6 Mrd. Jahre'],
      ['Leuchtkraft', '3,828 × 10²⁶ W'], ['Masseanteil', '99,86 % des Systems']
    ],
    atmosphere: [['Wasserstoff', '73 %'], ['Helium', '25 %'], ['Sauerstoff/Kohlenstoff', '~2 %']],
    facts: [
      'Licht braucht von der Sonne bis zur Erde 8 Minuten und 20 Sekunden.',
      'Jede Sekunde verliert sie 4 Millionen Tonnen Masse durch Kernfusion.',
      'In etwa 5 Milliarden Jahren bläht sie sich zum Roten Riesen auf.',
      'Ihr Magnetfeld erzeugt Polarlichter – und schützt uns vor kosmischer Strahlung.'
    ],
    missions: ['SOHO', 'Parker Solar Probe', 'Solar Orbiter'],
    liveKp: true
  },

  mercury: {
    id: 'mercury', name: 'Merkur', type: 'Gesteinsplanet', subtitle: 'Der Schnellste und Kleinste',
    color: '#b8b0a4', radiusE: 0.383, texture: 'textures/2k_mercury.jpg',
    desc: 'Merkur ist der kleinste Planet und der Sonne am nächsten. Er rast mit 47 km/s um die Sonne – schneller als jeder andere Planet. Ohne nennenswerte Atmosphäre schwanken seine Temperaturen extremer als irgendwo sonst im Sonnensystem.',
    stats: [
      ['Durchmesser', '4.879 km'], ['Masse', '3,30 × 10²³ kg'],
      ['Abstand zur Sonne', '57,9 Mio. km'], ['Umlaufzeit', '88 Tage'],
      ['Rotation', '58,6 Tage'], ['Sonnen-Tag', '176 Erdentage'],
      ['Temperatur', '−173 bis +427 °C'], ['Gravitation', '3,70 m/s²'],
      ['Monde', '0'], ['Bahngeschwindigkeit', '47,4 km/s']
    ],
    atmosphere: [['Exosphäre', 'O, Na, H, He – praktisch luftleer']],
    facts: [
      'Ein Merkur-Tag (von Sonnenaufgang zu Sonnenaufgang) dauert zwei Merkur-Jahre.',
      'Sein Eisenkern macht rund 85 % des Radius aus – der größte Anteil aller Planeten.',
      'In tiefen Polkratern, wo nie Sonne hinfällt, gibt es Wassereis.',
      'BepiColombo (ESA/JAXA) erreicht Merkur im November 2026.'
    ],
    missions: ['Mariner 10', 'MESSENGER', 'BepiColombo'],
    rotDays: 58.646, tilt: 0.034
  },

  venus: {
    id: 'venus', name: 'Venus', type: 'Gesteinsplanet', subtitle: 'Der glühende Zwilling der Erde',
    color: '#e8c88a', radiusE: 0.949, texture: 'textures/2k_venus_atmosphere.jpg',
    desc: 'Venus ist fast so groß wie die Erde, doch ein Treibhauseffekt aus 96 % CO₂ heizt sie auf 464 °C auf – heißer als Merkur. Eine dichte Schwefelsäure-Wolkendecke verbirgt ihre Oberfläche, und sie rotiert rückwärts: einmal um sich selbst in 243 Erdentagen.',
    stats: [
      ['Durchmesser', '12.104 km'], ['Masse', '4,87 × 10²⁴ kg'],
      ['Abstand zur Sonne', '108,2 Mio. km'], ['Umlaufzeit', '224,7 Tage'],
      ['Rotation', '243 Tage (rückläufig)'], ['Temperatur', '464 °C'],
      ['Atmosphärendruck', '92 bar'], ['Gravitation', '8,87 m/s²'],
      ['Monde', '0'], ['Bahngeschwindigkeit', '35,0 km/s']
    ],
    atmosphere: [['CO₂', '96,5 %'], ['N₂', '3,5 %'], ['SO₂ & Ar', '< 0,1 %']],
    facts: [
      'Ein Venus-Tag ist länger als ein Venus-Jahr.',
      'Der Druck auf der Oberfläche entspricht 900 m Wassertiefe auf der Erde.',
      'Die Wolken reflektieren so viel Licht, dass Venus der hellste „Stern“ am Himmel ist.',
      'Venera-Lander der Sowjetunion überlebten 1970–1984 nur rund eine Stunde auf der Oberfläche.'
    ],
    missions: ['Venera', 'Magellan', 'Venus Express', 'Akatsuki'],
    rotDays: -243.025, tilt: 177.36
  },

  earth: {
    id: 'earth', name: 'Erde', type: 'Gesteinsplanet', subtitle: 'Unsere blaue Heimat',
    color: '#4da6ff', radiusE: 1.0, texture: 'textures/2k_earth_daymap.jpg',
    desc: 'Die Erde ist der einzige bekannte Ort mit Leben – und der einzige Planet mit flüssigem Wasser an der Oberfläche. Eine dünne Atmosphäre aus Stickstoff und Sauerstoff, ein schützendes Magnetfeld und der große Mond machen sie zu einer kosmischen Ausnahmeerscheinung.',
    stats: [
      ['Durchmesser', '12.742 km'], ['Masse', '5,97 × 10²⁴ kg'],
      ['Abstand zur Sonne', '149,6 Mio. km'], ['Umlaufzeit', '365,256 Tage'],
      ['Rotation', '23 Std. 56 Min.'], ['Temperatur', '15 °C (Ø)'],
      ['Gravitation', '9,81 m/s²'], ['Monde', '1'],
      ['Bahngeschwindigkeit', '29,8 km/s'], ['Wasserfläche', '71 %']
    ],
    atmosphere: [['N₂', '78 %'], ['O₂', '21 %'], ['Ar', '0,9 %'], ['CO₂', '0,04 %']],
    moons: [{ name: 'Mond', note: '384.400 km · 27,3 Tage' }],
    facts: [
      'Der Mond entstand vor ~4,5 Mrd. Jahren durch eine Kollision mit einem marsgroßen Körper.',
      'Er entfernt sich jedes Jahr 3,8 cm von uns und stabilisiert die Erdachse.',
      'Das Magnetfeld lenkt Sonnenwind ab und lässt Polarlichter entstehen.',
      'Der höchste Berg (Everest, 8,8 km) ist kleiner als der tiefste Graben (10,9 km).'
    ],
    missions: ['Apollo', 'ISS', 'Artemis'],
    rotDays: 0.99727, tilt: 23.44, hasClouds: true, hasAtmos: true, hasNight: true
  },

  mars: {
    id: 'mars', name: 'Mars', type: 'Gesteinsplanet', subtitle: 'Der rote Wüstenplanet',
    color: '#e0663c', radiusE: 0.532, texture: 'textures/2k_mars.jpg',
    desc: 'Mars verdankt seine rostrote Farbe Eisenoxid-Staub. Er besitzt die höchsten Vulkane und die tiefsten Schluchten des Sonnensystems und war einst warm und feucht – heute ist er eine eiskalte Wüste mit einer sehr dünnen CO₂-Atmosphäre.',
    stats: [
      ['Durchmesser', '6.779 km'], ['Masse', '6,42 × 10²³ kg'],
      ['Abstand zur Sonne', '227,9 Mio. km'], ['Umlaufzeit', '687 Tage'],
      ['Rotation', '24 Std. 37 Min.'], ['Temperatur', '−65 °C (Ø)'],
      ['Gravitation', '3,72 m/s²'], ['Monde', '2'],
      ['Bahngeschwindigkeit', '24,1 km/s'], ['Atmosphärendruck', '0,006 bar']
    ],
    atmosphere: [['CO₂', '95 %'], ['N₂', '2,8 %'], ['Ar', '2 %'], ['O₂', '0,13 %']],
    moons: [{ name: 'Phobos', note: '11 km · stürzt in ~50 Mio. Jahren ab' }, { name: 'Deimos', note: '6 km' }],
    facts: [
      'Olympus Mons ist mit 21,9 km der höchste bekannte Vulkan im Sonnensystem.',
      'Valles Marineris würde ganz Europa von Spanien bis Russland durchschneiden.',
      'Der Rover Perseverance und der Hubschrauber Ingenuity erforschten den Jezero-Krater.',
      'Mars hat zwei Polkappen aus Wassereis und gefrorenem CO₂.'
    ],
    missions: ['Viking', 'Curiosity', 'Perseverance', 'Ingenuity'],
    rotDays: 1.02595, tilt: 25.19
  },

  jupiter: {
    id: 'jupiter', name: 'Jupiter', type: 'Gasriese', subtitle: 'Der König der Planeten',
    color: '#d9a066', radiusE: 11.209, texture: 'textures/2k_jupiter.jpg',
    desc: 'Jupiter ist der größte Planet – mehr als alle anderen zusammen wiegen weniger als er. Der Gasriese hat keine feste Oberfläche, sondern wirbelnde Wolkenbänder aus Ammoniak und Methan, darunter einen gigantischen Flüssigmetall-Wasserstoff-Kern.',
    stats: [
      ['Durchmesser', '139.820 km'], ['Masse', '1,898 × 10²⁷ kg'],
      ['Abstand zur Sonne', '778,5 Mio. km'], ['Umlaufzeit', '11,86 Jahre'],
      ['Rotation', '9 Std. 56 Min.'], ['Temperatur', '−110 °C'],
      ['Gravitation', '24,79 m/s²'], ['Monde', '95'],
      ['Bahngeschwindigkeit', '13,1 km/s'], ['Dichte', '1,33 g/cm³']
    ],
    atmosphere: [['H₂', '90 %'], ['He', '10 %'], ['CH₄, NH₃', 'Spuren']],
    moons: [{ name: 'Io', note: 'vulkanisch aktivster Körper' }, { name: 'Europa', note: 'Eispanzer über Ozean' }, { name: 'Ganymede', note: 'größter Mond im Sonnensystem' }, { name: 'Callisto', note: 'älteste Kraterfläche' }],
    facts: [
      'Der Große Rote Fleck ist ein Sturm, der größer als die Erde ist und seit über 350 Jahren tobt.',
      'Jupiter hat das stärkste Magnetfeld aller Planeten – rund 20.000-mal stärker als das der Erde.',
      'Die vier Galileischen Monde entdeckte Galileo Galilei 1610.',
      'Auf Europa könnte sich unter dem Eis ein tiefer Ozean mit Leben verbergen.'
    ],
    missions: ['Pioneer', 'Voyager', 'Galileo', 'Juno', 'JUICE', 'Europa Clipper'],
    rotDays: 0.41354, tilt: 3.13
  },

  saturn: {
    id: 'saturn', name: 'Saturn', type: 'Gasriese', subtitle: 'Der Herr der Ringe',
    color: '#e6d08a', radiusE: 9.449, texture: 'textures/2k_saturn.jpg',
    desc: 'Saturn ist berühmt für sein Ringsystem aus Milliarden Eis- und Gesteinsbrocken. Mit einer Dichte von nur 0,69 g/cm³ würde er in Wasser schwimmen. Seine Atmosphäre zeigt ein rätselhaftes Hexagon am Nordpol und riesige Stürme.',
    stats: [
      ['Durchmesser', '116.460 km'], ['Masse', '5,68 × 10²⁶ kg'],
      ['Abstand zur Sonne', '1,43 Mrd. km'], ['Umlaufzeit', '29,46 Jahre'],
      ['Rotation', '10 Std. 33 Min.'], ['Temperatur', '−140 °C'],
      ['Gravitation', '10,44 m/s²'], ['Monde', '274'],
      ['Bahngeschwindigkeit', '9,7 km/s'], ['Dichte', '0,69 g/cm³']
    ],
    atmosphere: [['H₂', '96 %'], ['He', '3 %'], ['CH₄', 'Spuren']],
    moons: [{ name: 'Titan', note: 'dichteste Atmosphäre, Methanseen' }, { name: 'Enceladus', note: 'Geysire aus Wasserdampf' }, { name: 'Rhea', note: 'Eismond' }, { name: 'Mimas', note: 'sieht aus wie der Todesstern' }],
    facts: [
      'Die Ringe sind ~70.000 km breit, aber nur etwa 10 bis 100 Meter dick.',
      'Im März 2025 wurden 128 neue Monde bestätigt – Saturn hat jetzt 274.',
      'Am Nordpol wirbelt ein sechseckiger Sturm von rund 30.000 km Durchmesser.',
      'Titan ist der einzige Mond mit einer dichten Atmosphäre und Seen aus flüssigem Methan.'
    ],
    missions: ['Pioneer 11', 'Voyager', 'Cassini-Huygens'],
    rotDays: 0.44401, tilt: 26.73, hasRing: true
  },

  uranus: {
    id: 'uranus', name: 'Uranus', type: 'Eisriese', subtitle: 'Der liegende Planet',
    color: '#7fd6e0', radiusE: 4.007, texture: 'textures/2k_uranus.jpg',
    desc: 'Uranus rotiert buchstäblich auf der Seite: Seine Achse ist um 97,8° geneigt, vermutlich durch eine frühe Kollision. Methan in der Atmosphäre absorbiert rotes Licht und verleiht ihm seine blass-türkise Farbe.',
    stats: [
      ['Durchmesser', '50.724 km'], ['Masse', '8,68 × 10²⁵ kg'],
      ['Abstand zur Sonne', '2,87 Mrd. km'], ['Umlaufzeit', '84,01 Jahre'],
      ['Rotation', '17 Std. 14 Min. (rückläufig)'], ['Temperatur', '−195 °C'],
      ['Gravitation', '8,69 m/s²'], ['Monde', '28'],
      ['Bahngeschwindigkeit', '6,8 km/s'], ['Achsenneigung', '97,8°']
    ],
    atmosphere: [['H₂', '83 %'], ['He', '15 %'], ['CH₄', '2 %']],
    moons: [{ name: 'Titania', note: 'größter Uranusmond' }, { name: 'Oberon', note: 'kraterreich' }, { name: 'Miranda', note: 'zerklüftete Klippen' }],
    facts: [
      'Uranus wurde 1781 von William Herschel entdeckt – der erste mit einem Teleskop gefundene Planet.',
      'Ein Uranus-Jahr dauert 84 Erdjahre, ein Pol bleibt 42 Jahre lang dunkel.',
      'Er hat 13 dunkle Ringe, die erst 1977 entdeckt wurden.',
      'Seine Atmosphäre ist die kälteste im Sonnensystem: bis −224 °C.'
    ],
    missions: ['Voyager 2'],
    rotDays: -0.71833, tilt: 97.77
  },

  neptune: {
    id: 'neptune', name: 'Neptun', type: 'Eisriese', subtitle: 'Der Sturmplanet',
    color: '#4f6bff', radiusE: 3.883, texture: 'textures/2k_neptune.jpg',
    desc: 'Neptun ist der äußerste Planet und der windigste Ort im Sonnensystem – Stürme erreichen über 2.000 km/h. Er wurde 1846 nicht durch Beobachtung, sondern durch mathematische Berechnung entdeckt.',
    stats: [
      ['Durchmesser', '49.244 km'], ['Masse', '1,024 × 10²⁶ kg'],
      ['Abstand zur Sonne', '4,50 Mrd. km'], ['Umlaufzeit', '164,8 Jahre'],
      ['Rotation', '16 Std. 6 Min.'], ['Temperatur', '−200 °C'],
      ['Gravitation', '11,15 m/s²'], ['Monde', '16'],
      ['Bahngeschwindigkeit', '5,4 km/s'], ['Windstärke', 'bis 2.100 km/h']
    ],
    atmosphere: [['H₂', '80 %'], ['He', '19 %'], ['CH₄', '1,5 %']],
    moons: [{ name: 'Triton', note: 'rotierend rückwärts, Geysire' }, { name: 'Nereid', note: 'exzentrische Bahn' }],
    facts: [
      'Neptun wurde 1846 durch die Berechnungen von Urbain Le Verrier aufgespürt.',
      'Seit seiner Entdeckung hat er erst eine einzige Umrundung der Sonne geschafft (2011).',
      'Voyager 2 ist bis heute die einzige Sonde, die ihn besucht hat (1989).',
      'Der Große Dunkle Fleck ist ein Sturm von der Größe der Erde.'
    ],
    missions: ['Voyager 2'],
    rotDays: 0.67125, tilt: 28.32
  },

  pluto: {
    id: 'pluto', name: 'Pluto', type: 'Zwergplanet', subtitle: 'Der liebste Zwergplanet',
    color: '#c9a98a', radiusE: 0.187, texture: null,
    desc: 'Pluto wurde 1930 entdeckt und war bis 2006 der neunte Planet. Seit der Neueinstufung als Zwergplanet bleibt er unser Liebling: Mit seinem herzförmigen Tombaugh-Regio, fünf Monden und einer dünnen Stickstoff-Atmosphäre ist er überraschend vielfältig.',
    stats: [
      ['Durchmesser', '2.377 km'], ['Masse', '1,31 × 10²² kg'],
      ['Abstand zur Sonne', '5,9 Mrd. km (Ø)'], ['Umlaufzeit', '248 Jahre'],
      ['Rotation', '6,4 Tage'], ['Temperatur', '−229 °C'],
      ['Gravitation', '0,62 m/s²'], ['Monde', '5'],
      ['Bahngeschwindigkeit', '4,7 km/s'], ['Status', 'Zwergplanet seit 2006']
    ],
    atmosphere: [['N₂', 'dominierend'], ['CH₄', 'Spuren'], ['CO', 'Spuren']],
    moons: [{ name: 'Charon', note: 'halb so groß wie Pluto' }, { name: 'Nix', note: '' }, { name: 'Hydra', note: '' }, { name: 'Kerberos', note: '' }, { name: 'Styx', note: '' }],
    facts: [
      'Pluto wurde 1930 von Clyde Tombaugh entdeckt.',
      'Seine Bahn ist so exzentrisch, dass er zwischen 1979 und 1999 näher an der Sonne war als Neptun.',
      'New Horizons flog 2015 in nur 12.500 km Entfernung an ihm vorbei.',
      'Pluto und Charon umkreisen gemeinsam einen Punkt zwischen ihnen – ein Doppelsystem.'
    ],
    missions: ['New Horizons'],
    rotDays: -6.3872, tilt: 122.53
  }
};

// Visual moon configs (dist in planet display radii, size in scene units)
export const MOON_VISUALS = {
  earth:   [{ name:'Mond', r:0.55, dist:2.1, period:27.32, color:'#cfcfcf', tex:'textures/2k_moon.jpg', inc:5.1 }],
  mars:    [{ name:'Phobos', r:0.09, dist:1.9, period:0.319, color:'#9c8b7a', inc:1 }, { name:'Deimos', r:0.07, dist:2.7, period:1.263, color:'#a89887', inc:2 }],
  jupiter: [{ name:'Io', r:0.22, dist:1.75, period:1.769, color:'#e8d27a', inc:0.5 }, { name:'Europa', r:0.20, dist:2.25, period:3.551, color:'#d8d2c4', inc:0.8 }, { name:'Ganymede', r:0.32, dist:2.9, period:7.155, color:'#a89a8a', inc:1 }, { name:'Callisto', r:0.29, dist:3.7, period:16.69, color:'#7d7468', inc:1.4 }],
  saturn:  [{ name:'Titan', r:0.28, dist:3.0, period:15.95, color:'#e0b060', inc:0.3 }, { name:'Enceladus', r:0.10, dist:2.55, period:1.37, color:'#f0f0f0', inc:0.2 }, { name:'Rhea', r:0.13, dist:3.5, period:4.52, color:'#c8c8c8', inc:0.4 }],
  uranus:  [{ name:'Titania', r:0.14, dist:2.6, period:8.7, color:'#b8b8b8', inc:0.5 }, { name:'Oberon', r:0.13, dist:3.3, period:13.46, color:'#a0a0a0', inc:0.7 }],
  neptune: [{ name:'Triton', r:0.16, dist:2.6, period:-5.88, color:'#cfd8d8', inc:15 }],
  pluto:   [{ name:'Charon', r:0.20, dist:2.0, period:6.387, color:'#b0a090', inc:0 }]
};

export const CERES = {
  id: 'ceres', name: 'Ceres', type: 'Zwergplanet', subtitle: 'Königin des Asteroidengürtels',
  color: '#9a938c',
  desc: 'Ceres ist der größte Körper im Asteroidengürtel zwischen Mars und Jupiter und seit 2006 ein Zwergplanet. Unter ihrer kraterreichen Kruste verbirgt sich möglicherweise ein Ozean aus salzigem Wasser.',
  stats: [
    ['Durchmesser', '939 km'], ['Masse', '9,4 × 10²⁰ kg'],
    ['Abstand zur Sonne', '2,77 AE'], ['Umlaufzeit', '4,6 Jahre'],
    ['Rotation', '9 Std. 4 Min.'], ['Temperatur', '−105 °C'],
    ['Gravitation', '0,27 m/s²'], ['Entdeckt', '1801 von Piazzi']
  ],
  atmosphere: [['Exosphäre', 'Wasserdampf-Spuren']],
  facts: [
    'Ceres enthält etwa ein Drittel der Gesamtmasse des Asteroidengürtels.',
    'Die Dawn-Sonde umkreiste sie 2015–2018 als erste Sonde um zwei Himmelskörper.',
    'In der Occator-Krater-Region leuchten Salzablagerungen – Reste eines unterirdischen Ozeans.',
    'Benannt nach der römischen Göttin des Ackerbaus.'
  ],
  missions: ['Dawn']
};


// Monde mit eigenen Infokarten
export const MOON_INFO = {
  Mond: {
    name: 'Mond', subtitle: 'Unser treuer Begleiter', type: 'Mond der Erde',
    desc: 'Der Mond ist der einzige natürliche Satellit der Erde und der fünftgrößte Mond im Sonnensystem. Er entstand vor etwa 4,5 Milliarden Jahren durch eine gewaltige Kollision und stabilisiert bis heute die Erdachse.',
    stats: [['Durchmesser','3.474 km'],['Abstand zur Erde','384.400 km'],['Umlaufzeit','27,3 Tage'],['Gravitation','1,62 m/s²'],['Temperatur','−130 bis +120 °C'],['Masse','7,35 × 10²² kg']],
    facts: ['Der Mond entfernt sich jedes Jahr 3,8 cm von der Erde.','Seine gebundene Rotation zeigt uns immer dieselbe Seite.','Apollo 11 landete am 20. Juli 1969 als erste bemannte Mission.','Seine Entstehung geht auf die Kollision mit einem marsgroßen Körper zurück.']
  },
  Phobos: {
    name: 'Phobos', subtitle: 'Der abstürzende Mond', type: 'Mond des Mars',
    desc: 'Phobos ist der größere der beiden Marsmonde und umkreist den Roten Planeten in nur 7 Stunden und 39 Minuten – schneller als der Mars sich dreht.',
    stats: [['Größe','27 × 22 × 18 km'],['Abstand zum Mars','9.376 km'],['Umlaufzeit','7 Std. 39 Min.'],['Gravitation','0,006 m/s²'],['Entdeckt','1877 von Hall'],['Schicksal','Absturz in ~50 Mio. Jahren']],
    facts: ['Auf Phobos würde ein Sprung mit 11 km/h die Fluchtgeschwindigkeit erreichen.','Der Stickney-Krater misst fast die Hälfte seines Durchmessers.','Seine Bahn wird immer kleiner – eines Tages zerbricht er oder stürzt auf den Mars.']
  },
  Deimos: {
    name: 'Deimos', subtitle: 'Der kleine Bruder', type: 'Mond des Mars',
    desc: 'Deimos ist der kleinere und äußere Marsmond. Seine Oberfläche ist mit Staub bedeckt und wirkt glatter als die von Phobos.',
    stats: [['Größe','15 × 12 × 11 km'],['Abstand zum Mars','23.460 km'],['Umlaufzeit','30 Std. 18 Min.'],['Gravitation','0,003 m/s²'],['Entdeckt','1877 von Hall'],['Masse','1,5 × 10¹⁵ kg']],
    facts: ['Von der Marsoberfläche aus wirkt Deimos wie ein heller Stern.','Sein Name bedeutet „Schrecken“ – der Bruder von Phobos („Furcht“).','Er könnte ein eingefangener Asteroid sein.']
  },
  Io: {
    name: 'Io', subtitle: 'Die vulkanische Welt', type: 'Mond des Jupiter',
    desc: 'Io ist der vulkanisch aktivste Körper im Sonnensystem: Über 400 aktive Vulkane schleudern Schwefel bis 500 km hoch. Die Gezeitenkräfte Jupiters heizen ihren Kern auf.',
    stats: [['Durchmesser','3.643 km'],['Abstand zum Jupiter','421.700 km'],['Umlaufzeit','1,77 Tage'],['Gravitation','1,80 m/s²'],['Vulkane','über 400'],['Entdeckt','1610 von Galilei']],
    facts: ['Io ist gelb-orange gefärbt durch Schwefelverbindungen.','Kein anderer Himmelskörper hat so viele aktive Vulkane.','Die Voyager-Sonden entdeckten 1979 erstmals Vulkanausbrüche auf Io.']
  },
  Europa: {
    name: 'Europa', subtitle: 'Der Eismond mit Ozean', type: 'Mond des Jupiter',
    desc: 'Unter Europas glatter Eisdecke verbirgt sich ein salziger Ozean mit mehr Wasser als alle Ozeane der Erde zusammen. Sie gilt als heißester Kandidat für außerirdisches Leben.',
    stats: [['Durchmesser','3.122 km'],['Abstand zum Jupiter','671.000 km'],['Umlaufzeit','3,55 Tage'],['Gravitation','1,31 m/s²'],['Eisdicke','15–25 km'],['Entdeckt','1610 von Galilei']],
    facts: ['Europas Ozean könnte doppelt so viel Wasser enthalten wie die Erde.','Die Oberfläche ist jünger als 100 Millionen Jahre – ständig neu geformt.','Die NASA-Sonde Europa Clipper ist seit 2024 auf dem Weg zu ihr.']
  },
  Ganymede: {
    name: 'Ganymede', subtitle: 'Der größte Mond', type: 'Mond des Jupiter',
    desc: 'Ganymede ist der größte Mond im Sonnensystem – sogar größer als der Planet Merkur. Er ist der einzige Mond mit einem eigenen Magnetfeld.',
    stats: [['Durchmesser','5.268 km'],['Abstand zum Jupiter','1,07 Mio. km'],['Umlaufzeit','7,15 Tage'],['Gravitation','1,43 m/s²'],['Magnetfeld','eigenes'],['Entdeckt','1610 von Galilei']],
    facts: ['Ganymede übertrifft Merkur an Größe, aber nicht an Masse.','Unter seiner Eiskruste könnte ebenfalls ein Ozean liegen.','Die ESA-Sonde JUICE erreicht ihn voraussichtlich 2031.']
  },
  Callisto: {
    name: 'Callisto', subtitle: 'Die älteste Kraterfläche', type: 'Mond des Jupiter',
    desc: 'Callisto hat die älteste und am stärksten von Kratern übersäte Oberfläche im Sonnensystem. Seine Bahn liegt weit außerhalb der gefährlichen Strahlungszone Jupiters.',
    stats: [['Durchmesser','4.821 km'],['Abstand zum Jupiter','1,88 Mio. km'],['Umlaufzeit','16,69 Tage'],['Gravitation','1,24 m/s²'],['Alter','~4 Mrd. Jahre'],['Entdeckt','1610 von Galilei']],
    facts: ['Callisto gilt als möglicher Standort für eine künftige bemannte Jupiter-Basis.','Seine Oberfläche hat sich seit Milliarden Jahren kaum verändert.','Er ist der äußerste der vier Galileischen Monde.']
  },
  Titan: {
    name: 'Titan', subtitle: 'Der Mond mit Atmosphäre', type: 'Mond des Saturn',
    desc: 'Titan ist der einzige Mond mit einer dichten Atmosphäre und der einzige bekannte Himmelskörper außer der Erde mit Seen und Flüssen – allerdings aus flüssigem Methan.',
    stats: [['Durchmesser','5.150 km'],['Abstand zum Saturn','1,22 Mio. km'],['Umlaufzeit','15,95 Tage'],['Gravitation','1,35 m/s²'],['Atmosphäre','N₂, CH₄ · 1,45 bar'],['Entdeckt','1655 von Huygens']],
    facts: ['Die Huygens-Sonde landete 2005 erstmals auf Titan.','Bei −179 °C sind Methan und Ethan flüssig wie Wasser auf der Erde.','Titan ist größer als Merkur und hat eine dichte orange Wolkenhülle.']
  },
  Enceladus: {
    name: 'Enceladus', subtitle: 'Der Geysirmond', type: 'Mond des Saturn',
    desc: 'Aus dem Südpol von Enceladus schießen Geysire aus Wasserdampf und Eis bis zu 500 km ins All. Unter der Eiskruste liegt ein globaler Ozean.',
    stats: [['Durchmesser','504 km'],['Abstand zum Saturn','238.000 km'],['Umlaufzeit','1,37 Tage'],['Gravitation','0,11 m/s²'],['Albedo','99 %'],['Entdeckt','1789 von Herschel']],
    facts: ['Enceladus reflektiert fast das gesamte Sonnenlicht – er ist der hellste Mond.','Die Geysire speisen den E-Ring des Saturn mit Eispartikeln.','Die Cassini-Sonde flog 2008 direkt durch die Dampfwolke.']
  },
  Rhea: {
    name: 'Rhea', subtitle: 'Der eisige Begleiter', type: 'Mond des Saturn',
    desc: 'Rhea ist der zweitgrößte Saturnmond und besteht fast vollständig aus Wassereis mit einem steinigen Kern.',
    stats: [['Durchmesser','1.527 km'],['Abstand zum Saturn','527.000 km'],['Umlaufzeit','4,52 Tage'],['Gravitation','0,26 m/s²'],['Dichte','1,24 g/cm³'],['Entdeckt','1672 von Cassini']],
    facts: ['Rhea ist stark kraterreich und erinnert an eine gefrorene Version des Mondes.','Sie besitzt eine sehr dünne Sauerstoff-Exosphäre.','Manche Forscher halten sie für einen möglichen Trümmerring-Mond.']
  },
  Titania: {
    name: 'Titania', subtitle: 'Der größte Uranusmond', type: 'Mond des Uranus',
    desc: 'Titania ist der größte Mond des Uranus und wurde 1787 von William Herschel entdeckt. Seine Oberfläche ist von tiefen Schluchten und Kratern geprägt.',
    stats: [['Durchmesser','1.578 km'],['Abstand zum Uranus','436.000 km'],['Umlaufzeit','8,71 Tage'],['Gravitation','0,38 m/s²'],['Entdeckt','1787 von Herschel'],['Temperatur','−203 °C']],
    facts: ['Titania besitzt eine riesige Schlucht namens Messina Chasmata.','Wie alle Uranusmonde kreist sie in der fast senkrecht stehenden Äquatorebene.','Voyager 2 fotografierte sie 1986 als einzige Sonde.']
  },
  Oberon: {
    name: 'Oberon', subtitle: 'Der äußere Uranusmond', type: 'Mond des Uranus',
    desc: 'Oberon ist der zweitgrößte Uranusmond und der äußerste der fünf großen Monde. Seine dunkle Oberfläche ist alt und stark verkratert.',
    stats: [['Durchmesser','1.523 km'],['Abstand zum Uranus','584.000 km'],['Umlaufzeit','13,46 Tage'],['Gravitation','0,35 m/s²'],['Entdeckt','1787 von Herschel'],['Temperatur','−203 °C']],
    facts: ['Oberon hat einen großen Krater mit dunklem Boden.','Seine Bahn liegt außerhalb der Ringe des Uranus.','Auch ihn sah Voyager 2 nur aus großer Entfernung.']
  },
  Triton: {
    name: 'Triton', subtitle: 'Der rückwärts kreisende Mond', type: 'Mond des Neptun',
    desc: 'Triton umkreist Neptun rückwärts – ein Hinweis darauf, dass er ein eingefangenes Kuipergürtel-Objekt ist. An seinem Südpol brechen Stickstoff-Geysire aus.',
    stats: [['Durchmesser','2.707 km'],['Abstand zum Neptun','354.800 km'],['Umlaufzeit','−5,88 Tage'],['Gravitation','0,78 m/s²'],['Temperatur','−235 °C'],['Entdeckt','1846 von Lassell']],
    facts: ['Triton ist der einzige große Mond mit rückläufiger Bahn.','Voyager 2 entdeckte 1989 dunkle Geysire auf seiner Oberfläche.','Mit −235 °C gehört er zu den kältesten Orten im Sonnensystem.']
  },
  Charon: {
    name: 'Charon', subtitle: 'Plutos Doppelgänger', type: 'Mond des Pluto',
    desc: 'Charon ist mit einem Durchmesser von 1.212 km mehr als halb so groß wie Pluto. Die beiden umkreisen gemeinsam einen Punkt zwischen ihnen – ein wahres Doppelsystem.',
    stats: [['Durchmesser','1.212 km'],['Abstand zum Pluto','19.600 km'],['Umlaufzeit','6,39 Tage'],['Gravitation','0,29 m/s²'],['Entdeckt','1978 von Christy'],['Temperatur','−220 °C']],
    facts: ['Charon und Pluto zeigen sich gegenseitig immer dieselbe Seite.','Sein Nordpol ist rötlich gefärbt durch gefrorene Gase von Pluto.','New Horizons fotografierte ihn 2015 aus nächster Nähe.']
  }
};

export const TOUR = [
  { id: 'sun', text: 'Alles beginnt hier: Die Sonne vereint 99,86 % der Masse unseres Sonnensystems.' },
  { id: 'mercury', text: 'Merkur – klein, schnell und voller Extreme zwischen Glut und Kälte.' },
  { id: 'venus', text: 'Venus glüht unter einer Schwefelsäure-Wolkendecke bei 464 °C.' },
  { id: 'earth', text: 'Die Erde – unser einziger bekannter blauer Punkt mit Leben.' },
  { id: 'mars', text: 'Mars mit Olympus Mons und Valles Marineris – der rote Wüstenplanet.' },
  { id: 'jupiter', text: 'Jupiter, der Gigant: Stürme größer als die Erde und 95 Monde.' },
  { id: 'saturn', text: 'Saturn und seine Ringe aus Eis – 274 Monde kreisen um ihn.' },
  { id: 'uranus', text: 'Uranus liegt auf der Seite und rollt einmal in 84 Jahren um die Sonne.' },
  { id: 'neptune', text: 'Neptun – dunkel, eisig und Heimat der stärksten Winde.' },
  { id: 'pluto', text: 'Pluto, der Zwergplanet mit dem Herz – unser liebster Außenseiter.' }
];

export const SPEEDS = [
  { label: 'Echtzeit', value: 1 },
  { label: '1 Std/s', value: 3600 },
  { label: '1 Tag/s', value: 86400 },
  { label: '1 Woche/s', value: 604800 },
  { label: '1 Monat/s', value: 2592000 },
  { label: '1 Jahr/s', value: 31557600 }
];
