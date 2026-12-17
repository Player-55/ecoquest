{{-- Shows an image from public/images/... only if the file exists, so empty slots never look broken. --}}
@if (file_exists(public_path($src)))
    <figure class="figure">
        <div class="img-wrap"><img src="{{ asset($src) }}" alt="{{ $alt ?? $caption }}" loading="lazy"></div>
        <figcaption>{{ $caption }}</figcaption>
    </figure>
@endif
