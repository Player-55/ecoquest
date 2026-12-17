@extends('layouts.app')
@section('title', 'Save your planet, one choice at a time')

@section('content')
{{-- Hero: Earth seen from orbit --}}
<section class="hero hero-space">
    <span class="stars" aria-hidden="true"></span>
    <span class="stars-2" aria-hidden="true"></span>
    <span class="horizon" aria-hidden="true"></span>
    <div class="hero-inner">
        <div class="hero-copy">
            <span class="tag">Free e-learning for university students</span>
            <h1 style="margin-top:20px">Save your planet,<br><em class="accent">one choice</em> at a time.</h1>
            <p>Learn how climate change affects Malaysia, and how your daily choices can help. Complete four levels, earn Eco Points and badges, and watch your planet heal.</p>
            <div class="btn-row">
                @auth
                    <a href="{{ route('dashboard') }}" class="btn btn-primary btn-arrow">Continue your quest</a>
                @else
                    <a href="{{ route('register') }}" class="btn btn-primary btn-arrow">Start your quest</a>
                    <a href="{{ route('login') }}" class="btn btn-outline">I already have an account</a>
                @endauth
            </div>
        </div>
        <div class="hero-art">
            <figure class="center mb-0">
                @include('partials.planet', ['stage' => 4, 'id' => 'hero'])
                <figcaption class="small">This is the planet you are playing for. In the quest it starts polluted, and every level you complete helps it heal.</figcaption>
            </figure>
        </div>
    </div>
    <div class="hero-stats">
        <div><strong>4</strong>Interactive levels</div>
        <div><strong>4</strong>Games &amp; activities</div>
        <div><strong>2050</strong>Malaysia's net-zero target</div>
        <div><strong>1</strong>Planet to heal</div>
    </div>
</section>

{{-- How it works --}}
<section class="section">
    <div class="container">
        <div class="section-head">
            <div>
                <span class="eyebrow">How it works</span>
                <h2 class="mb-0">Your quest in three steps</h2>
            </div>
            <p>Short lessons, hands-on activities and quick quizzes, so you learn by doing rather than just reading.</p>
        </div>
        <div class="grid grid-3">
            <div class="card step-card">
                <span class="step-n">01</span>
                <h3>Take the pre-test</h3>
                <p class="muted mb-0">10 quick questions to see what you already know.</p>
            </div>
            <div class="card step-card">
                <span class="step-n">02</span>
                <h3>Play four levels</h3>
                <p class="muted mb-0">Watch, learn, play an activity and pass a quiz in each level to earn Eco Points.</p>
            </div>
            <div class="card step-card">
                <span class="step-n">03</span>
                <h3>Heal your planet</h3>
                <p class="muted mb-0">Finish with the post-test, collect the Eco Hero badge and climb the leaderboard.</p>
            </div>
        </div>
    </div>
</section>

{{-- Levels --}}
<section class="section section-forest">
    <div class="container">
        <div class="section-head">
            <div>
                <span class="eyebrow">The levels</span>
                <h2 class="mb-0">Four levels, four ways<br>to <em class="accent">make a difference</em></h2>
            </div>
            <p>Each level unlocks the next. Complete them all to bring your planet back to life.</p>
        </div>
        <div class="grid grid-4">
            @foreach ($levels as $n => $level)
                <div class="lvl reveal">
                    <span class="lvl-n">0{{ $n }}</span>
                    <h3>{{ $level['title'] }}</h3>
                    <p>{{ $level['tagline'] }}</p>
                    <span class="lvl-act">Activity: {{ $level['activity_name'] }}</span>
                </div>
            @endforeach
        </div>
    </div>
</section>

{{-- Activities --}}
<section class="section">
    <div class="container">
        <div class="section-head">
            <div>
                <span class="eyebrow">Learn by doing</span>
                <h2 class="mb-0">Games and activities in every level</h2>
            </div>
        </div>
        <div class="act-grid">
            <div class="card act-card">
                <span class="act-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
                <div><h3>Cause &amp; Effect Chain</h3><p class="muted mb-0">Link burning fuel to floods, one step at a time.</p></div>
            </div>
            <div class="card act-card">
                <span class="act-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/></svg></span>
                <div><h3>Carbon Footprint Calculator</h3><p class="muted mb-0">See your own footprint and get personal tips.</p></div>
            </div>
            <div class="card act-card">
                <span class="act-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/><path d="M10 11v6M14 11v6"/></svg></span>
                <div><h3>Sort the Trash</h3><p class="muted mb-0">Put 10 everyday items into the right bin.</p></div>
            </div>
            <div class="card act-card">
                <span class="act-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg></span>
                <div><h3>Malaysia 2050</h3><p class="muted mb-0">Make choices and see two possible futures.</p></div>
            </div>
        </div>
    </div>
</section>

{{-- Made for Malaysia --}}
<section class="section" style="padding-top:16px">
    <div class="container">
        <div class="grid grid-2" style="align-items:center;gap:40px">
            <div>
                <span class="eyebrow">Made for Malaysia</span>
                <h2>Real issues,<br><em style="color:var(--green)">real agencies</em></h2>
                <p class="muted">Every level includes a <strong>Malaysia Corner</strong> with local facts and links to official agencies, from checking the Air Pollutant Index with Jabatan Alam Sekitar to recycling with SWCorp and urban farming with Jabatan Pertanian.</p>
                <a href="{{ route('resources') }}" class="btn btn-outline btn-arrow">See Malaysian agencies</a>
            </div>
            <div class="facts-v3">
                <div class="fact"><span class="big">2050</span>Malaysia's target year for net-zero greenhouse gas emissions <span class="cite">(Bernama, 2024)</span></div>
                <div class="fact"><span class="big">RM6.1 bil</span>Estimated losses from the 2021 floods <span class="cite">(DOSM, 2022)</span></div>
                <div class="fact"><span class="big">37.9%</span>Malaysia's national recycling rate in 2024 <span class="cite">(Dzulkifli, 2026)</span></div>
                <div class="fact"><span class="big">~40%</span>Share of landfilled waste that could be recycled <span class="cite">(Dzulkifli, 2026)</span></div>
            </div>
        </div>
    </div>
</section>

{{-- Call to action --}}
<section class="section-tight">
    <div class="container">
        <div class="cta-panel">
            <span class="stars" aria-hidden="true"></span>
            <div style="position:relative">
                <h2>Small actions, <em class="accent">big impact.</em></h2>
                <p>Start with the pre-test today and see how much you can change in four levels.</p>
                <div class="btn-row">
                    @auth
                        <a href="{{ route('dashboard') }}" class="btn btn-primary btn-arrow">Continue your quest</a>
                    @else
                        <a href="{{ route('register') }}" class="btn btn-primary btn-arrow">Start your quest</a>
                    @endauth
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
