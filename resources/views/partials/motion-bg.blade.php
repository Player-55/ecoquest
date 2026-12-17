{{-- Decorative moving background: blurred blobs, drifting clouds and falling leaves. --}}
@php $leaf = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>'; @endphp
<div class="hero-bg" aria-hidden="true">
    @unless ($leavesOnly ?? false)
        <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
        <span class="cloud c1"></span><span class="cloud c2"></span><span class="cloud c3"></span>
    @endunless
    <span class="leaf l1">{!! $leaf !!}</span><span class="leaf l2">{!! $leaf !!}</span><span class="leaf l3">{!! $leaf !!}</span><span class="leaf l4">{!! $leaf !!}</span><span class="leaf l5">{!! $leaf !!}</span>
</div>
