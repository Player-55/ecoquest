{{-- The learner's planet, seen from orbit. $stage = 0 (polluted) to 4 (healed). --}}
@php $pid = $id ?? 'p'; @endphp
<svg class="planet globe stage-{{ $stage }}" viewBox="0 0 320 320" role="img" aria-label="Your planet: stage {{ $stage }} of 4{{ $stage >= 4 ? ', fully healed' : '' }}">
    <defs>
        <radialGradient id="ocean-{{ $pid }}" cx="38%" cy="32%" r="75%">
            <stop offset="0" stop-color="#5CC2EC"/><stop offset=".45" stop-color="#1D74A3"/><stop offset="1" stop-color="#0A2F4D"/>
        </radialGradient>
        <radialGradient id="shade-{{ $pid }}" cx="34%" cy="28%" r="80%">
            <stop offset=".45" stop-color="#020A14" stop-opacity="0"/><stop offset=".85" stop-color="#020A14" stop-opacity=".55"/><stop offset="1" stop-color="#020A14" stop-opacity=".85"/>
        </radialGradient>
        <radialGradient id="atmo-{{ $pid }}" cx="50%" cy="50%" r="50%">
            <stop offset=".80" stop-color="#7CC8FF" stop-opacity="0"/><stop offset=".845" stop-color="#7CC8FF" stop-opacity=".55"/><stop offset="1" stop-color="#7CC8FF" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="shine-{{ $pid }}" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="globe-{{ $pid }}"><circle cx="160" cy="160" r="118"/></clipPath>
    </defs>

    <circle cx="160" cy="160" r="140" fill="url(#atmo-{{ $pid }})"/>
    <g clip-path="url(#globe-{{ $pid }})">
        <circle cx="160" cy="160" r="118" fill="url(#ocean-{{ $pid }})"/>
        {{-- continents --}}
        <g class="land">
            <path d="M58 96c18-22 52-30 74-18 14 8 10 24 26 30 18 7 22 26 8 38-12 10-30 4-40 16-10 13-4 34-20 40-18 6-34-12-46-28-12-18-16-56-2-78z"/>
            <path d="M188 70c20-8 46-2 60 14 10 12 2 26 12 38 9 11 26 12 26 28 0 18-20 22-34 18-14-5-20-20-34-22-16-2-28 8-38-4-10-14 2-30-2-44-3-12-6-22 10-28z"/>
            <path d="M178 196c14-8 34-4 44 8 9 11 6 28-6 36-12 9-30 6-40-4-9-10-10-32 2-40z"/>
            <path d="M96 238c10-4 22 0 26 8 3 8-4 16-14 16-12 0-20-18-12-24z"/>
        </g>
        {{-- forests that grow back as levels are completed --}}
        <g class="forest">
            <path class="tree t1" d="M76 110c10-8 26-8 32 2 6 11-6 20-18 20-14 0-22-14-14-22z"/>
            <path class="tree t2" d="M206 84c12-4 26 2 28 12 2 10-10 16-22 14-12-1-18-20-6-26z"/>
            <path class="tree t3" d="M94 158c9-6 22-2 24 8 2 10-8 18-18 16-10-1-14-18-6-24z"/>
            <path class="tree t4" d="M188 206c8-6 22-4 26 6 3 9-6 16-16 15-10 0-16-14-10-21z"/>
            <path class="tree fl" d="M244 128c8-4 18 0 20 8 1 8-8 12-16 10-9-2-12-14-4-18z"/>
        </g>
        {{-- clean white clouds (healthy planet) --}}
        <g class="clouds">
            <path d="M38 142c10-8 26-8 36-4 10-6 26-4 32 4-6 6-20 8-32 6-12 4-28 2-36-6z"/>
            <path d="M148 118c12-10 32-10 44-4 12-8 32-6 40 4-8 8-26 10-40 6-14 6-34 4-44-6z"/>
            <path d="M118 222c10-8 26-8 34-2 10-4 22-2 28 4-8 6-22 6-30 3-12 4-26 2-32-5z"/>
        </g>
        {{-- pollution haze and smog --}}
        <circle class="haze" cx="160" cy="160" r="118"/>
        <g class="smog">
            <ellipse cx="128" cy="128" rx="46" ry="16"/>
            <ellipse cx="214" cy="150" rx="40" ry="14"/>
            <ellipse cx="150" cy="196" rx="52" ry="15"/>
        </g>
        <circle cx="160" cy="160" r="118" fill="url(#shade-{{ $pid }})"/>
        <ellipse cx="118" cy="104" rx="46" ry="34" fill="url(#shine-{{ $pid }})"/>
    </g>
    <circle cx="160" cy="160" r="118" fill="none" stroke="#A8DCFF" stroke-opacity=".55" stroke-width="1.5"/>
</svg>
