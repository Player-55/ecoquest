{{-- Flip cards: $cards = [[front, back], ...]; $title; $hint --}}
<h3>{{ $title }}</h3>
<div class="flip-grid">
    @foreach ($cards as [$front, $back])
        <button type="button" class="flip" aria-pressed="false">
            <span class="flip-inner">
                <span class="flip-face flip-front">
                    <strong>{{ $front }}</strong>
                    <span class="hint"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>{{ $hint ?? 'Tap to flip' }}</span>
                </span>
                <span class="flip-face flip-back">{{ $back }}</span>
            </span>
        </button>
    @endforeach
</div>
