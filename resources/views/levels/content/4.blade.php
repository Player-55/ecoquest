@if ($part === 'learn')
    <h2>Living green as a student</h2>
    <p>You don't need to change everything at once. Small habits, repeated every day, add up.</p>
    <div class="grid grid-2" style="margin:14px 0">
        <div class="card"><h3>Energy</h3><p class="mb-0 muted">Switch off lights, fans and the air-conditioner when you leave. Unplug chargers. Use natural light during the day.</p></div>
        <div class="card"><h3>Transport</h3><p class="mb-0 muted">Walk or cycle for short trips. Use buses, LRT or MRT, or carpool to class and events.</p></div>
        <div class="card"><h3>Food</h3><p class="mb-0 muted">Order only what you can finish, bring your own container to tapau, and try more plant-based meals.</p></div>
        <div class="card"><h3>Fashion</h3><p class="mb-0 muted">Rewear, swap or buy pre-loved (bundle) clothes. Buy fewer, better-quality items and repair them.</p></div>
    </div>

    @include('partials.figure', ['src' => 'images/levels/4-main.jpg', 'caption' => 'Small green habits on campus. (AI-generated illustration)'])

    <h3>Grow your own: urban farming</h3>
    <p>Nearly 78% of Malaysians live in urban areas (RTM, 2026). <strong>Urban farming (pertanian bandar)</strong> and <strong>community gardens (kebun komuniti)</strong> let city people grow vegetables close to home. This means less transport and packaging, and food scraps can be turned into compost. A recent programme at Kebun Komuniti Sejahtera Rasah Kemayan showed participants how to make compost from organic waste, organic pesticides and water-saving systems (RTM, 2026).</p>
    <p>Even a small balcony or hostel window can grow herbs like serai (lemongrass), daun kesum or chilli.</p>

    <h3>Be flood-ready</h3>
    <p>With heavier rain, floods can happen quickly. Know your area's risk, keep an emergency bag ready (documents, power bank, torch, medicine, water) and follow official warnings.</p>
    @include('partials.mythfact', ['items' => [
        ["One person's choices don't make any difference.", 'myth', 'Habits add up across millions of people, and your choices also influence friends and family.'],
        ['Buying pre-loved clothes helps reduce waste.', 'fact', 'Wearing clothes for longer means fewer new clothes need to be made and fewer end up in landfill.'],
        ['You need a big farm to grow your own food.', 'myth', 'Herbs and chillies can grow in pots on a balcony, and community gardens give city people space to farm.'],
    ]])

    <h3>My green pledge</h3>
    <p class="muted">Tick the habits you will try this week. This is just for you; it is not saved or graded.</p>
    <div data-pledge>
        <ul class="pledge">
            <li><label><input type="checkbox"> Switch off lights and air-con when I leave my room</label></li>
            <li><label><input type="checkbox"> Take public transport, walk or carpool at least twice</label></li>
            <li><label><input type="checkbox"> Bring my own bottle and food container</label></li>
            <li><label><input type="checkbox"> Finish my food and avoid food waste</label></li>
            <li><label><input type="checkbox"> Separate my rubbish for recycling</label></li>
        </ul>
        <div class="pledge-meter"><span data-pledge-count>0 of 5 habits chosen</span></div>
        <div class="progress-bar" style="margin-top:8px"><span style="width:0%"></span></div>
    </div>
@elseif ($part === 'corner')
    <h3 style="margin-top:10px">Agencies that help you live green and stay safe</h3>
    <div class="table-wrap">
        <table class="data">
            <thead><tr><th>Agency</th><th>What it does</th><th>How you can use it</th></tr></thead>
            <tbody>
                <tr><td><a href="https://www.doa.gov.my" target="_blank" rel="noopener">Jabatan Pertanian Malaysia (DOA)</a></td><td>Department of Agriculture: supports crop farming, including urban agriculture</td><td>Look for urban farming guides and programmes to start a small garden</td></tr>
                <tr><td><a href="https://publicinfobanjir.water.gov.my" target="_blank" rel="noopener">Public InfoBanjir (JPS)</a></td><td>Department of Irrigation and Drainage: rainfall and river level information</td><td>Check river levels in your area during heavy rain</td></tr>
                <tr><td><a href="https://www.nadma.gov.my" target="_blank" rel="noopener">NADMA</a></td><td>National Disaster Management Agency</td><td>Follow official disaster updates and preparedness advice</td></tr>
                <tr><td><a href="https://www.met.gov.my" target="_blank" rel="noopener">MetMalaysia</a></td><td>Malaysian Meteorological Department</td><td>Check weather warnings before you travel</td></tr>
            </tbody>
        </table>
    </div>
@elseif ($part === 'summary')
    <ul>
        <li>Save energy, choose low-carbon transport, waste less food and buy fewer new clothes.</li>
        <li>Urban farming cuts food transport and turns food waste into compost.</li>
        <li>Use Public InfoBanjir, NADMA and MetMalaysia to stay safe during floods and extreme weather.</li>
    </ul>
    <p>Ready to put it into practice? Try the <a href="{{ route('challenge') }}">7-Day Green Challenge</a>.</p>
@elseif ($part === 'sources')
    <ul class="sources">
        <li>RTM. (2026, January 19). Tanah terbiar dan rezab bandar dimanfaatkan untuk pertanian bandar. <em>Berita RTM</em>. <a href="https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/tanah-terbiar-dan-rezab-bandar-dimanfaatkan-untuk-pertanian-bandar/" target="_blank" rel="noopener">Link</a></li>
    </ul>
@endif
