{{-- The learner's planet: a 3D Earth you can drag to spin (public/js/globe.js).
     $stage = 0 (polluted) to 4 (healed). The SVG drawing shows if 3D is not supported. --}}
<div class="globe3d" data-stage="{{ $stage }}" data-textures="{{ asset('images/globe') }}" role="img" aria-label="Your planet: stage {{ $stage }} of 4{{ $stage >= 4 ? ', fully healed' : '' }}. Drag or use the arrow keys to spin it.">
    @include('partials.planet-svg')
    <span class="globe-hint" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>
        Drag to spin
    </span>
</div>
