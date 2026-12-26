const LINE = {
  fill: 'none',
  stroke: 'var(--text)',
  strokeWidth: 3.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const FURN = { fill: 'var(--border)', stroke: 'var(--text-muted)', strokeWidth: 0.8 } as const;
const BELL = { fill: 'var(--text-muted)', stroke: 'var(--text)', strokeWidth: 0.8 } as const;
const LEG = { stroke: 'var(--text-muted)', strokeWidth: 3, strokeLinecap: 'round' } as const;

function Figure({ name, color }: { name: string; color: string }) {
  const m = { fill: color, fillOpacity: 0.32 } as const;
  switch (name) {
    case 'split-squat':
      return (
        <>
          <rect x="8" y="105" width="34" height="6" {...FURN} />
          <line x1="12" y1="111" x2="12" y2="135" {...LEG} />
          <line x1="38" y1="111" x2="38" y2="135" {...LEG} />
          <ellipse cx="103" cy="97" rx="22" ry="9" transform="rotate(14 103 97)" {...m} />
          <g {...LINE}>
            <polyline points="20,102 30,100 62,126 84,92" />
            <polyline points="84,92 86,52" />
            <polyline points="84,92 122,101 114,133 128,133" />
            <polyline points="86,54 88,92" />
            <circle cx="87" cy="40" r="8" />
          </g>
          <rect x="80" y="94" width="16" height="7" rx="2" {...BELL} />
        </>
      );
    case 'pushup':
      return (
        <>
          <ellipse cx="116" cy="114" rx="11" ry="8" {...m} />
          <g {...LINE}>
            <polyline points="22,133 70,121 118,112" />
            <polyline points="118,112 106,124 120,134" />
            <circle cx="132" cy="106" r="8" />
          </g>
        </>
      );
    case 'row':
      return (
        <>
          <rect x="120" y="95" width="42" height="6" {...FURN} />
          <line x1="124" y1="101" x2="124" y2="135" {...LEG} />
          <line x1="158" y1="101" x2="158" y2="135" {...LEG} />
          <ellipse cx="88" cy="79" rx="22" ry="7" transform="rotate(-15 88 79)" {...m} />
          <g {...LINE}>
            <polyline points="62,133 48,133 60,108 66,84" />
            <polyline points="66,84 110,72" />
            <polyline points="110,74 128,93" />
            <polyline points="104,77 88,84 96,104" />
            <circle cx="121" cy="68" r="8" />
          </g>
          <rect x="88" y="104" width="16" height="7" rx="2" {...BELL} />
        </>
      );
    case 'hip-thrust':
      return (
        <>
          <rect x="8" y="100" width="42" height="35" {...FURN} />
          <ellipse cx="86" cy="92" rx="12" ry="9" {...m} />
          <g {...LINE}>
            <polyline points="42,96 84,90" />
            <polyline points="84,90 118,94 124,133 138,133" />
            <circle cx="26" cy="90" r="8" />
          </g>
          <rect x="76" y="79" width="16" height="7" rx="2" {...BELL} />
        </>
      );
    case 'sl-rdl':
      return (
        <>
          <ellipse cx="58" cy="80" rx="24" ry="7" transform="rotate(-10 58 80)" {...m} />
          <g {...LINE}>
            <polyline points="92,133 80,133 82,108 80,84" />
            <polyline points="80,84 122,70" />
            <polyline points="80,84 34,76" />
            <polyline points="120,72 120,104" />
            <circle cx="134" cy="66" r="8" />
          </g>
          <rect x="112" y="104" width="16" height="7" rx="2" {...BELL} />
        </>
      );
    case 'shoulder-press':
      return (
        <>
          <circle cx="70" cy="62" r="9" {...m} />
          <circle cx="104" cy="62" r="9" {...m} />
          <g {...LINE}>
            <polyline points="87,62 87,100" />
            <polyline points="70,62 104,62" />
            <polyline points="75,133 87,100 99,133" />
            <polyline points="70,62 64,32" />
            <polyline points="104,62 110,32" />
            <circle cx="87" cy="48" r="8" />
          </g>
          <rect x="54" y="29" width="20" height="6" rx="2" {...BELL} />
          <rect x="100" y="29" width="20" height="6" rx="2" {...BELL} />
        </>
      );
    case 'goblet-squat':
      return (
        <>
          <ellipse cx="93" cy="111" rx="21" ry="8" transform="rotate(-5 93 111)" {...m} />
          <g {...LINE}>
            <polyline points="98,133 86,133 112,108 74,114" />
            <polyline points="74,114 90,68" />
            <polyline points="90,70 98,94 104,82" />
            <circle cx="93" cy="56" r="8" />
          </g>
          <rect x="101" y="72" width="7" height="16" rx="2" {...BELL} />
        </>
      );
    case 'thruster':
      return (
        <>
          <ellipse cx="87" cy="108" rx="24" ry="8" {...m} />
          <g {...LINE}>
            <polyline points="87,70 87,104" />
            <polyline points="70,70 104,70" />
            <polyline points="66,133 62,114 87,104 112,114 108,133" />
            <polyline points="70,70 66,84 72,66" />
            <polyline points="104,70 108,84 102,66" />
            <circle cx="87" cy="57" r="8" />
          </g>
          <rect x="60" y="62" width="20" height="6" rx="2" {...BELL} />
          <rect x="94" y="62" width="20" height="6" rx="2" {...BELL} />
          <g {...LINE} strokeWidth={2}>
            <polyline points="87,44 87,28" />
            <polyline points="82,33 87,28 92,33" />
          </g>
        </>
      );
    case 'glute-bridge':
      return (
        <>
          <ellipse cx="92" cy="102" rx="12" ry="9" {...m} />
          <g {...LINE}>
            <polyline points="46,128 88,104 116,94 124,133 138,133" />
            <polyline points="46,131 80,132" />
            <circle cx="30" cy="126" r="8" />
          </g>
        </>
      );
    case 'reverse-crunch':
      return (
        <>
          <ellipse cx="62" cy="126" rx="20" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="44,130 84,124" />
            <polyline points="84,124 88,92 122,96" />
            <polyline points="44,131 74,133" />
            <circle cx="30" cy="126" r="8" />
          </g>
        </>
      );
    case 'dead-bug':
      return (
        <>
          <ellipse cx="62" cy="126" rx="20" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="44,130 82,128" />
            <polyline points="82,128 88,94 124,98" />
            <polyline points="82,128 150,122" />
            <polyline points="44,130 46,96" />
            <polyline points="48,130 56,98" />
            <circle cx="30" cy="126" r="8" />
          </g>
        </>
      );
    case 'toe-taps':
      return (
        <>
          <ellipse cx="62" cy="126" rx="20" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="44,130 82,128" />
            <polyline points="82,128 88,94 124,98" />
            <polyline points="82,128 96,104 122,132" />
            <polyline points="44,131 74,133" />
            <circle cx="30" cy="126" r="8" />
          </g>
        </>
      );
    case 'russian-twist':
      return (
        <>
          <ellipse cx="70" cy="108" rx="14" ry="10" {...m} />
          <g {...LINE}>
            <polyline points="80,126 56,88" />
            <polyline points="80,126 112,108 130,124" />
            <polyline points="58,90 76,96 96,102" />
            <circle cx="50" cy="78" r="8" />
          </g>
          <rect x="92" y="96" width="14" height="12" rx="2" {...BELL} />
        </>
      );
    case 'pull-apart':
      return (
        <>
          <ellipse cx="87" cy="66" rx="20" ry="8" {...m} />
          <g {...LINE}>
            <polyline points="87,64 87,100" />
            <polyline points="75,133 87,100 99,133" />
            <polyline points="70,64 34,64" />
            <polyline points="104,64 140,64" />
            <circle cx="87" cy="48" r="8" />
          </g>
          <line x1="34" y1="68" x2="140" y2="68" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'jump-rope':
      return (
        <>
          <circle cx="75" cy="118" r="7" {...m} />
          <circle cx="99" cy="118" r="7" {...m} />
          <path d="M58,90 C44,16 130,16 116,90" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <g {...LINE}>
            <polyline points="87,56 87,96" />
            <polyline points="75,126 87,96 99,126" />
            <polyline points="70,60 62,78 58,90" />
            <polyline points="104,60 112,78 116,90" />
            <polyline points="70,60 104,60" />
            <circle cx="87" cy="44" r="8" />
          </g>
        </>
      );
    case 'rdl':
      return (
        <>
          <ellipse cx="80" cy="100" rx="16" ry="7" transform="rotate(-80 80 100)" {...m} />
          <g {...LINE}>
            <polyline points="98,133 84,133 84,110 78,86" />
            <polyline points="78,86 120,70" />
            <polyline points="118,72 116,104" />
            <circle cx="132" cy="64" r="8" />
          </g>
          <rect x="106" y="104" width="20" height="7" rx="2" {...BELL} />
        </>
      );
    case 'lateral-walk':
      return (
        <>
          <circle cx="78" cy="98" r="8" {...m} />
          <circle cx="96" cy="98" r="8" {...m} />
          <g {...LINE}>
            <polyline points="87,62 87,98" />
            <polyline points="74,64 100,64" />
            <polyline points="74,64 78,82 87,80" />
            <polyline points="100,64 96,82 87,80" />
            <polyline points="64,133 70,114 87,98 104,114 110,133" />
            <circle cx="87" cy="50" r="8" />
          </g>
          <line x1="71" y1="113" x2="103" y2="113" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <g {...LINE} strokeWidth={2}>
            <polyline points="128,110 154,110" />
            <polyline points="148,104 154,110 148,116" />
          </g>
        </>
      );
    case 'march':
      return (
        <>
          <ellipse cx="98" cy="100" rx="13" ry="6" {...m} />
          <g {...LINE}>
            <polyline points="87,60 87,98" />
            <polyline points="84,133 86,116 87,98" />
            <polyline points="87,98 108,98 106,120" />
            <polyline points="87,64 100,78 110,70" />
            <polyline points="87,64 78,82 72,94" />
            <circle cx="88" cy="47" r="8" />
          </g>
        </>
      );
    case 'stretch':
      return (
        <>
          <ellipse cx="96" cy="128" rx="24" ry="5" {...m} />
          <g {...LINE}>
            <polyline points="50,130 136,130 140,120" />
            <polyline points="50,130 86,100" />
            <polyline points="84,102 124,122" />
            <circle cx="96" cy="92" r="8" />
          </g>
        </>
      );
    case 'run':
      return (
        <>
          <ellipse cx="92" cy="104" rx="14" ry="8" {...m} />
          <g {...LINE}>
            <polyline points="92,56 86,92" />
            <polyline points="86,92 106,106 102,131" />
            <polyline points="86,92 72,114 52,110" />
            <polyline points="91,62 102,78 112,68" />
            <polyline points="91,62 78,76 72,88" />
            <circle cx="94" cy="44" r="8" />
          </g>
        </>
      );
    case 'bird-dog':
      return (
        <>
          <ellipse cx="78" cy="96" rx="20" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="54,93 100,95" />
            <polyline points="54,93 56,133" />
            <polyline points="100,95 98,133 124,133" />
            <polyline points="54,92 14,88" />
            <polyline points="100,95 154,89" />
            <circle cx="42" cy="78" r="8" />
          </g>
        </>
      );
    case 'forearm-plank':
      return (
        <>
          <ellipse cx="88" cy="118" rx="20" ry="7" transform="rotate(-7 88 118)" {...m} />
          <g {...LINE}>
            <polyline points="24,133 28,124 122,111" />
            <polyline points="118,112 118,133 140,133" />
            <circle cx="136" cy="106" r="8" />
          </g>
        </>
      );
    case 'side-plank':
      return (
        <>
          <ellipse cx="96" cy="111" rx="18" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="52,92 150,131" />
            <polyline points="52,92 52,133" />
            <polyline points="52,92 56,54" />
            <circle cx="40" cy="86" r="8" />
          </g>
        </>
      );
    case 'reverse-lunge':
      return (
        <>
          <ellipse cx="96" cy="94" rx="16" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="84,92 108,95 106,133 118,133" />
            <polyline points="84,92 66,124 46,128 42,133" />
            <polyline points="84,92 86,54" />
            <polyline points="86,58 82,76 80,92" />
            <circle cx="87" cy="41" r="8" />
          </g>
          <rect x="74" y="92" width="14" height="7" rx="2" {...BELL} />
        </>
      );
    case 'sumo-squat':
      return (
        <>
          <ellipse cx="70" cy="102" rx="13" ry="6" transform="rotate(14 70 102)" {...m} />
          <ellipse cx="104" cy="102" rx="13" ry="6" transform="rotate(-14 104 102)" {...m} />
          <g {...LINE}>
            <polyline points="87,58 87,96" />
            <polyline points="48,133 56,133 60,106 87,96 114,106 118,133 126,133" />
            <polyline points="74,62 100,62" />
            <polyline points="74,62 80,82 87,92" />
            <polyline points="100,62 94,82 87,92" />
            <circle cx="87" cy="46" r="8" />
          </g>
          <rect x="83" y="92" width="8" height="18" rx="2" {...BELL} />
        </>
      );
    case 'skater':
      return (
        <>
          <ellipse cx="98" cy="102" rx="14" ry="7" transform="rotate(60 98 102)" {...m} />
          <g {...LINE}>
            <polyline points="92,92 106,112 100,133 112,133" />
            <polyline points="92,92 74,114 58,126" />
            <polyline points="92,92 80,58" />
            <polyline points="82,62 98,76 110,74" />
            <polyline points="82,62 66,70 56,64" />
            <circle cx="76" cy="46" r="8" />
          </g>
          <g {...LINE} strokeWidth={2}>
            <polyline points="150,90 124,90" />
            <polyline points="130,84 124,90 130,96" />
          </g>
        </>
      );
    case 'leg-press':
      return (
        <>
          <polygon points="26,92 34,86 74,124 66,130" {...FURN} />
          <line x1="50" y1="112" x2="50" y2="135" {...LEG} />
          <line x1="70" y1="128" x2="70" y2="135" {...LEG} />
          <rect x="128" y="78" width="7" height="42" transform="rotate(-30 131 99)" {...FURN} />
          <line x1="138" y1="96" x2="160" y2="70" {...LEG} />
          <ellipse cx="86" cy="106" rx="18" ry="7" transform="rotate(-38 86 106)" {...m} />
          <g {...LINE}>
            <polyline points="70,118 40,88" />
            <polyline points="70,118 100,92 128,104" />
            <polyline points="44,92 58,108 66,110" />
            <circle cx="33" cy="80" r="8" />
          </g>
        </>
      );
    case 'seated-row':
      return (
        <>
          <rect x="30" y="112" width="42" height="6" {...FURN} />
          <line x1="36" y1="118" x2="36" y2="135" {...LEG} />
          <line x1="66" y1="118" x2="66" y2="135" {...LEG} />
          <rect x="120" y="94" width="6" height="26" {...FURN} />
          <rect x="156" y="56" width="8" height="79" {...FURN} />
          <line x1="68" y1="94" x2="156" y2="94" stroke="var(--text-muted)" strokeWidth="1.5" />
          <ellipse cx="54" cy="84" rx="7" ry="14" {...m} />
          <g {...LINE}>
            <polyline points="54,110 58,70" />
            <polyline points="54,110 90,98 118,110" />
            <polyline points="58,72 42,88 66,94" />
            <circle cx="60" cy="58" r="8" />
          </g>
          <rect x="66" y="90" width="6" height="9" rx="2" {...BELL} />
        </>
      );
    case 'chest-press':
      return (
        <>
          <rect x="38" y="58" width="6" height="54" {...FURN} />
          <rect x="38" y="108" width="46" height="6" {...FURN} />
          <line x1="60" y1="114" x2="60" y2="135" {...LEG} />
          <ellipse cx="64" cy="74" rx="10" ry="6" {...m} />
          <g {...LINE}>
            <polyline points="52,104 54,64" />
            <polyline points="52,104 86,104 88,133 98,133" />
            <polyline points="54,66 72,74 96,70" />
            <circle cx="56" cy="51" r="8" />
          </g>
          <rect x="96" y="62" width="7" height="16" rx="2" {...BELL} />
          <line x1="103" y1="70" x2="130" y2="70" {...LEG} />
          <line x1="130" y1="50" x2="130" y2="135" {...LEG} />
        </>
      );
    case 'leg-curl':
      return (
        <>
          <rect x="26" y="108" width="108" height="6" {...FURN} />
          <line x1="34" y1="114" x2="34" y2="135" {...LEG} />
          <line x1="126" y1="114" x2="126" y2="135" {...LEG} />
          <ellipse cx="114" cy="101" rx="14" ry="5" {...m} />
          <g {...LINE}>
            <polyline points="48,102 96,102 128,103 142,80" />
            <polyline points="50,103 44,112" />
            <circle cx="36" cy="98" r="8" />
          </g>
          <circle cx="144" cy="76" r="6" {...FURN} />
        </>
      );
    case 'lat-pulldown':
      return (
        <>
          <line x1="87" y1="26" x2="87" y2="36" stroke="var(--text-muted)" strokeWidth="1.5" />
          <rect x="44" y="34" width="86" height="5" rx="2" {...BELL} />
          <rect x="64" y="100" width="46" height="6" {...FURN} />
          <ellipse cx="78" cy="80" rx="6" ry="12" transform="rotate(12 78 80)" {...m} />
          <ellipse cx="96" cy="80" rx="6" ry="12" transform="rotate(-12 96 80)" {...m} />
          <g {...LINE}>
            <polyline points="87,60 87,98" />
            <polyline points="72,64 102,64" />
            <polyline points="72,64 58,58 56,38" />
            <polyline points="102,64 116,58 118,38" />
            <polyline points="80,100 76,133" />
            <polyline points="94,100 98,133" />
            <circle cx="87" cy="50" r="8" />
          </g>
        </>
      );
    case 'stair-stepper':
      return (
        <>
          <rect x="66" y="122" width="32" height="6" {...FURN} />
          <rect x="96" y="108" width="32" height="6" {...FURN} />
          <line x1="140" y1="68" x2="140" y2="135" {...LEG} />
          <line x1="118" y1="70" x2="140" y2="70" {...LEG} />
          <ellipse cx="100" cy="96" rx="12" ry="5" transform="rotate(40 100 96)" {...m} />
          <g {...LINE}>
            <polyline points="90,54 92,90" />
            <polyline points="92,90 108,96 112,108" />
            <polyline points="92,90 88,110 82,122" />
            <polyline points="90,56 104,66 118,70" />
            <circle cx="89" cy="42" r="8" />
          </g>
        </>
      );
    case 'bicycle':
      return (
        <>
          <ellipse cx="72" cy="122" rx="15" ry="5" transform="rotate(12 72 122)" {...m} />
          <g {...LINE}>
            <polyline points="52,116 92,128" />
            <polyline points="92,128 80,104 98,98" />
            <polyline points="92,128 130,122 152,118" />
            <polyline points="54,116 64,102 46,104" />
            <circle cx="42" cy="114" r="8" />
          </g>
        </>
      );
    case 'walk':
      return (
        <>
          <ellipse cx="88" cy="98" rx="12" ry="6" {...m} />
          <g {...LINE}>
            <polyline points="88,58 87,96" />
            <polyline points="87,96 100,114 108,133" />
            <polyline points="87,96 78,116 68,131" />
            <polyline points="88,64 98,82 104,92" />
            <polyline points="88,64 78,80 72,90" />
            <circle cx="89" cy="46" r="8" />
          </g>
        </>
      );
    case 'hip-flexor-stretch':
      return (
        <>
          <ellipse cx="80" cy="108" rx="14" ry="6" transform="rotate(30 80 108)" {...m} />
          <g {...LINE}>
            <polyline points="88,100 118,100 120,133" />
            <polyline points="88,100 66,133 40,133" />
            <polyline points="88,100 90,62" />
            <polyline points="90,66 106,84 116,96" />
            <circle cx="91" cy="50" r="8" />
          </g>
        </>
      );
    case 'calf-stretch':
      return (
        <>
          <rect x="150" y="30" width="8" height="105" rx="1" {...FURN} />
          <ellipse cx="66" cy="120" rx="12" ry="5" transform="rotate(-38 66 120)" {...m} />
          <g {...LINE}>
            <polyline points="92,96 50,133 42,133" />
            <polyline points="92,96 122,110 120,133 130,133" />
            <polyline points="92,96 118,64" />
            <polyline points="116,68 134,62 147,60" />
            <circle cx="126" cy="54" r="8" />
          </g>
        </>
      );
    case 'bicep-curl':
      return (
        <>
          <ellipse cx="80" cy="84" rx="7" ry="11" {...m} />
          <ellipse cx="94" cy="84" rx="7" ry="11" {...m} />
          <g {...LINE}>
            <polyline points="87,62 87,100" />
            <polyline points="75,133 87,100 99,133" />
            <polyline points="80,64 78,92 66,72" />
            <polyline points="94,64 96,92 108,72" />
            <circle cx="87" cy="48" r="8" />
          </g>
          <rect x="58" y="66" width="16" height="6" rx="2" {...BELL} />
          <rect x="100" y="66" width="16" height="6" rx="2" {...BELL} />
        </>
      );
    case 'overhead-tricep':
      return (
        <>
          <ellipse cx="92" cy="50" rx="6" ry="12" {...m} />
          <g {...LINE}>
            <polyline points="87,62 87,100" />
            <polyline points="75,133 87,100 99,133" />
            <polyline points="84,64 92,36 82,54" />
            <polyline points="90,64 94,36 84,56" />
            <circle cx="78" cy="48" r="8" />
          </g>
          <rect x="74" y="54" width="16" height="7" rx="2" {...BELL} />
        </>
      );
    case 'quad-stretch':
      return (
        <>
          <ellipse cx="104" cy="116" rx="16" ry="6" {...m} />
          <g {...LINE}>
            <polyline points="40,124 88,122" />
            <polyline points="88,122 132,128 150,130" />
            <polyline points="88,122 122,112 94,100" />
            <polyline points="60,122 80,108 96,102" />
            <circle cx="28" cy="120" r="8" />
          </g>
        </>
      );
    case 'childs-pose':
      return (
        <>
          <ellipse cx="70" cy="112" rx="22" ry="6" transform="rotate(20 70 112)" {...m} />
          <g {...LINE}>
            <polyline points="36,133 72,133 48,106" />
            <polyline points="48,106 92,122" />
            <polyline points="92,122 142,132" />
            <circle cx="104" cy="125" r="8" />
          </g>
        </>
      );
    case 'seated-shoulder-press':
      return (
        <>
          <rect x="56" y="62" width="6" height="50" rx="2" {...FURN} />
          <rect x="56" y="110" width="42" height="6" rx="2" {...FURN} />
          <line x1="62" y1="116" x2="62" y2="135" {...LEG} />
          <line x1="90" y1="116" x2="90" y2="135" {...LEG} />
          <circle cx="71" cy="70" r="9" {...m} />
          <g {...LINE}>
            <polyline points="70,105 70,68" />
            <polyline points="70,105 106,105 108,133 118,133" />
            <polyline points="70,70 88,60 86,36" />
            <circle cx="71" cy="54" r="8" />
          </g>
          <rect x="76" y="31" width="20" height="7" rx="2" {...BELL} />
        </>
      );
    case 'seated-bicep-curl':
      return (
        <>
          <rect x="56" y="62" width="6" height="50" rx="2" {...FURN} />
          <rect x="56" y="110" width="42" height="6" rx="2" {...FURN} />
          <line x1="62" y1="116" x2="62" y2="135" {...LEG} />
          <line x1="90" y1="116" x2="90" y2="135" {...LEG} />
          <ellipse cx="76" cy="82" rx="7" ry="11" {...m} />
          <g {...LINE}>
            <polyline points="70,105 70,68" />
            <polyline points="70,105 106,105 108,133 118,133" />
            <polyline points="70,70 76,94 96,78" />
            <circle cx="71" cy="54" r="8" />
          </g>
          <rect x="88" y="72" width="18" height="7" rx="2" {...BELL} />
        </>
      );
    case 'seated-overhead-tricep':
      return (
        <>
          <rect x="56" y="62" width="6" height="50" rx="2" {...FURN} />
          <rect x="56" y="110" width="42" height="6" rx="2" {...FURN} />
          <line x1="62" y1="116" x2="62" y2="135" {...LEG} />
          <line x1="90" y1="116" x2="90" y2="135" {...LEG} />
          <ellipse cx="78" cy="50" rx="6" ry="12" {...m} />
          <g {...LINE}>
            <polyline points="70,105 70,68" />
            <polyline points="70,105 106,105 108,133 118,133" />
            <polyline points="70,70 80,36 56,46" />
            <circle cx="71" cy="54" r="8" />
          </g>
          <rect x="48" y="44" width="8" height="16" rx="2" {...BELL} />
        </>
      );
    case 'seated-hammer-curl':
      return (
        <>
          <rect x="56" y="62" width="6" height="50" rx="2" {...FURN} />
          <rect x="56" y="110" width="42" height="6" rx="2" {...FURN} />
          <line x1="62" y1="116" x2="62" y2="135" {...LEG} />
          <line x1="90" y1="116" x2="90" y2="135" {...LEG} />
          <ellipse cx="76" cy="82" rx="7" ry="11" {...m} />
          <g {...LINE}>
            <polyline points="70,105 70,68" />
            <polyline points="70,105 106,105 108,133 118,133" />
            <polyline points="70,70 76,94 96,78" />
            <circle cx="71" cy="54" r="8" />
          </g>
          <rect x="93" y="67" width="7" height="18" rx="2" {...BELL} />
        </>
      );
    case 'dead-bug-tap':
      return (
        <>
          <ellipse cx="62" cy="126" rx="20" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="44,130 82,128" />
            <polyline points="82,128 88,94 122,98" />
            <polyline points="82,128 108,104 122,131 130,129" />
            <polyline points="46,130 48,96" />
            <polyline points="50,130 58,98" />
            <circle cx="30" cy="126" r="8" />
          </g>
        </>
      );
    case 'crunch':
      return (
        <>
          <ellipse cx="68" cy="124" rx="16" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="48,118 62,128 88,131" />
            <polyline points="88,131 112,100 126,133 138,133" />
            <polyline points="50,119 72,112 92,108" />
            <circle cx="39" cy="108" r="8" />
          </g>
        </>
      );
    case 'side-plank-knees':
      return (
        <>
          <ellipse cx="86" cy="106" rx="16" ry="7" transform="rotate(24 86 106)" {...m} />
          <g {...LINE}>
            <polyline points="54,90 96,112 124,131" />
            <polyline points="124,131 156,131" />
            <polyline points="54,90 52,133" />
            <polyline points="54,90 58,54" />
            <circle cx="42" cy="82" r="8" />
          </g>
        </>
      );
    case 'arm-circles':
      return (
        <>
          <circle cx="70" cy="64" r="7" {...m} />
          <circle cx="104" cy="64" r="7" {...m} />
          <ellipse cx="38" cy="64" rx="8" ry="13" fill="none" stroke={color} strokeWidth="2" />
          <ellipse cx="136" cy="64" rx="8" ry="13" fill="none" stroke={color} strokeWidth="2" />
          <g {...LINE}>
            <polyline points="87,64 87,100" />
            <polyline points="75,133 87,100 99,133" />
            <polyline points="38,64 136,64" />
            <circle cx="87" cy="48" r="8" />
          </g>
        </>
      );
    case 'floor-press':
      return (
        <>
          <ellipse cx="56" cy="123" rx="13" ry="7" {...m} />
          <g {...LINE}>
            <polyline points="44,130 88,131" />
            <polyline points="88,131 112,100 126,133 138,133" />
            <polyline points="54,129 54,82" />
            <circle cx="31" cy="126" r="8" />
          </g>
          <rect x="44" y="75" width="20" height="7" rx="2" {...BELL} />
          <g {...LINE} strokeWidth={2}>
            <polyline points="76,104 76,82" />
            <polyline points="71,87 76,82 81,87" />
          </g>
        </>
      );
    case 'floor-fly':
      return (
        <>
          <g {...LEG} fill="none">
            <polyline points="77,118 74,94" />
            <polyline points="97,118 100,94" />
          </g>
          <circle cx="66" cy="124" r="8" {...m} />
          <circle cx="108" cy="124" r="8" {...m} />
          <g {...LINE}>
            <polyline points="66,127 108,127" />
            <polyline points="66,127 40,122 24,104" />
            <polyline points="108,127 134,122 150,104" />
            <circle cx="87" cy="120" r="8" />
          </g>
          <rect x="14" y="97" width="20" height="7" rx="2" {...BELL} />
          <rect x="140" y="97" width="20" height="7" rx="2" {...BELL} />
          <path d="M30,86 Q44,62 72,56" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M144,86 Q130,62 102,56" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <polyline points="66,51 72,56 67,62" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <polyline points="108,51 102,56 107,62" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'incline-row':
      return (
        <>
          <polygon points="62,112 114,72 119,78 67,118" {...FURN} />
          <line x1="92" y1="98" x2="92" y2="135" {...LEG} />
          <line x1="76" y1="135" x2="112" y2="135" {...LEG} />
          <ellipse cx="88" cy="80" rx="18" ry="7" transform="rotate(-38 88 80)" {...m} />
          <g {...LINE}>
            <polyline points="108,68 60,106" />
            <polyline points="60,106 44,121 30,133 38,133" />
            <polyline points="106,70 80,68 84,98" />
            <circle cx="120" cy="58" r="8" />
          </g>
          <rect x="74" y="98" width="20" height="7" rx="2" {...BELL} />
        </>
      );
    case 'incline-reverse-fly':
      return (
        <>
          <line x1="87" y1="112" x2="87" y2="135" {...LEG} />
          <line x1="70" y1="135" x2="104" y2="135" {...LEG} />
          <circle cx="68" cy="72" r="9" {...m} />
          <circle cx="106" cy="72" r="9" {...m} />
          <g {...LINE}>
            <polyline points="68,72 106,72" />
            <polyline points="68,72 46,74 28,66" />
            <polyline points="106,72 128,74 146,66" />
            <polyline points="76,108 62,133" />
            <polyline points="98,108 112,133" />
          </g>
          <rect x="72" y="70" width="30" height="44" rx="3" {...FURN} />
          <g {...LINE}>
            <circle cx="87" cy="58" r="8" />
          </g>
          <rect x="18" y="59" width="20" height="7" rx="2" {...BELL} />
          <rect x="136" y="59" width="20" height="7" rx="2" {...BELL} />
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
            <path d="M54,112 Q34,102 28,82" />
            <polyline points="24,88 28,82 34,86" />
            <path d="M120,112 Q140,102 146,82" />
            <polyline points="150,88 146,82 140,86" />
          </g>
        </>
      );
    case 'breathing':
      return (
        <>
          <ellipse cx="68" cy="124" rx="16" ry="8" {...m} />
          <g {...LINE}>
            <polyline points="44,130 88,131" />
            <polyline points="88,131 112,100 126,133 138,133" />
            <polyline points="48,128 60,117 72,124" />
            <circle cx="31" cy="126" r="8" />
          </g>
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
            <path d="M58,102 q5,-6 10,0 t10,0" />
            <path d="M58,90 q5,-6 10,0 t10,0" />
          </g>
        </>
      );
    case 'shadow-boxing':
      return (
        <>
          <circle cx="86" cy="65" r="9" {...m} />
          <g {...LINE}>
            <polyline points="86,62 86,100" />
            <polyline points="72,133 86,100 100,133" />
            <polyline points="86,65 110,63 134,61" />
            <polyline points="86,66 97,82 105,70" />
            <circle cx="87" cy="47" r="8" />
          </g>
          <circle cx="138" cy="61" r="5" fill={color} />
          <circle cx="106" cy="68" r="5" fill={color} />
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
            <line x1="148" y1="61" x2="158" y2="61" />
            <line x1="146" y1="53" x2="154" y2="48" />
            <line x1="146" y1="69" x2="154" y2="74" />
          </g>
        </>
      );
    case 'standing-breathing':
      return (
        <>
          <ellipse cx="87" cy="74" rx="11" ry="10" {...m} />
          <g {...LINE}>
            <polyline points="87,62 87,100" />
            <polyline points="77,133 87,100 97,133" />
            <polyline points="87,64 74,80 70,98" />
            <polyline points="87,64 100,80 104,98" />
            <circle cx="87" cy="48" r="8" />
          </g>
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
            <path d="M106,44 q5,-6 10,0 t10,0" />
            <path d="M106,54 q5,-6 10,0 t10,0" />
          </g>
        </>
      );
    case 'band-pulse':
      return (
        <>
          <circle cx="70" cy="64" r="8" {...m} />
          <circle cx="104" cy="64" r="8" {...m} />
          <g {...LINE}>
            <polyline points="87,62 87,100" />
            <polyline points="75,133 87,100 99,133" />
            <polyline points="87,64 70,64 58,82 66,76" />
            <polyline points="87,64 104,64 116,82 108,76" />
            <circle cx="87" cy="48" r="8" />
          </g>
          <ellipse cx="87" cy="76" rx="22" ry="4" fill="none" stroke={color} strokeWidth="2.5" />
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="48,76 30,76" />
            <polyline points="36,71 30,76 36,81" />
            <polyline points="126,76 144,76" />
            <polyline points="138,71 144,76 138,81" />
          </g>
        </>
      );
    default:
      return null;
  }
}

export const FIGURE_NAMES = [
  'split-squat',
  'pushup',
  'row',
  'hip-thrust',
  'sl-rdl',
  'shoulder-press',
  'goblet-squat',
  'thruster',
  'glute-bridge',
  'reverse-crunch',
  'dead-bug',
  'toe-taps',
  'russian-twist',
  'pull-apart',
  'jump-rope',
  'rdl',
  'lateral-walk',
  'march',
  'stretch',
  'run',
  'bird-dog',
  'side-plank',
  'reverse-lunge',
  'sumo-squat',
  'skater',
  'leg-press',
  'seated-row',
  'chest-press',
  'leg-curl',
  'lat-pulldown',
  'stair-stepper',
  'bicycle',
  'walk',
  'hip-flexor-stretch',
  'calf-stretch',
  'bicep-curl',
  'overhead-tricep',
  'quad-stretch',
  'childs-pose',
  'seated-shoulder-press',
  'seated-bicep-curl',
  'seated-overhead-tricep',
  'seated-hammer-curl',
  'dead-bug-tap',
  'crunch',
  'side-plank-knees',
  'arm-circles',
  'floor-press',
  'floor-fly',
  'incline-row',
  'incline-reverse-fly',
  'breathing',
  'shadow-boxing',
  'standing-breathing',
  'band-pulse',
  'forearm-plank',
];

export default function MoveFigure({ name, color }: { name: string; color: string }) {
  if (!FIGURE_NAMES.includes(name)) return null;
  return (
    <svg
      viewBox="0 24 175 114"
      className="shrink-0 w-[104px] h-auto rounded-xl"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      role="img"
      aria-label={name.replace(/-/g, ' ')}
    >
      <line x1="6" y1="135" x2="169" y2="135" stroke="var(--border)" strokeWidth="1.5" />
      <Figure name={name} color={color} />
    </svg>
  );
}
