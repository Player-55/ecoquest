{{-- Home page Earth: the real photo. Drag (or use the arrow keys) to tilt and turn it. --}}
<div class="earth-photo" tabindex="0" role="img" aria-label="Planet Earth seen from space. Drag or use the arrow keys to turn it.">
    <div class="earth-photo-inner">
        <img src="{{ asset('images/earth-photo.webp') }}" alt="" draggable="false" width="686" height="686">
        <span class="earth-photo-shine" aria-hidden="true"></span>
    </div>
    <span class="globe-hint" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>
        Drag to spin
    </span>
</div>
