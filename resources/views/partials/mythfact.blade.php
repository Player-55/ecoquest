{{-- Myth or Fact: $items = [[statement, 'myth'|'fact', explanation], ...] --}}
<h3>Myth or fact?</h3>
<p class="muted">Decide first, then tap an answer to check.</p>
<div class="mf" data-mythfact>
    @foreach ($items as [$statement, $answer, $explain])
        <div class="mf-item" data-answer="{{ $answer }}" data-explain="{{ $explain }}">
            <strong>"{{ $statement }}"</strong>
            <div class="mf-buttons"><button type="button" class="btn btn-outline btn-sm" data-pick="myth">Myth</button><button type="button" class="btn btn-outline btn-sm" data-pick="fact">Fact</button></div>
            <div class="mf-feedback" aria-live="polite"></div>
        </div>
    @endforeach
</div>
