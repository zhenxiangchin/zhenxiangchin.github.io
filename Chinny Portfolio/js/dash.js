/* A small working copy of the Unread Half dashboard (29 Dec 2026), used on the front page and on the project page.
   Its words, numbers and clips were copied from the real one by hand; nothing here talks to it.
   Only put in what is already public. Unreleased videos stay behind the locked buttons, as a number only. */
window.UH_DASH = (box, { site, esc, start = 'pipeline' }) => {
  const M = f => site('media/uh/' + f), YT = id => 'https://youtu.be/' + id, IG = 'https://www.instagram.com/unreadhalf/';
  const P = { // icons, drawn as in the real dashboard
    pipeline: 'M3 3v18h18M7 14l4-4 3 3 5-6', team: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4', videos: 'M3 6h6l2 2h10v11H3z', instagram: 'M4 4h16v16H4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M17 7h.01', brain: 'M12 5v14M12 6a3 3 0 0 0-6 0 3.5 3.5 0 0 0-1 6 3.5 3.5 0 0 0 2 6 3 3 0 0 0 5 0M12 6a3 3 0 0 1 6 0 3.5 3.5 0 0 1 1 6 3.5 3.5 0 0 1-2 6 3 3 0 0 1-5 0', sounds: 'M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4',
    boss: 'M4 18l-1-11 5 4 4-7 4 7 5-4-1 11z', scout: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', creative: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z', script: 'M4 20l1-4L16 5l3 3L8 19zM13 8l3 3', fact: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5', designer: 'M3 4h18v16H3zM21 15l-5-5L5 20M8 8.5h.01', animation: 'M3 5h18v14H3zM10 9l5 3-5 3z', sound: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0', quality: 'M4 20V10M10 20V4M16 20v-8M21 20H2', me: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-4 4-6 8-6s8 2 8 6', publisher: 'M12 16V4M7 9l5-5 5 5M4 20h16', analyst: 'M12 4a8 8 0 1 0 8 8h-8zM15 3a8 8 0 0 1 6 6h-6z', lock: 'M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3', play: 'M7 5l12 7-12 7z' };
  const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const clip = (f, t, w) => `<figure><video src="${M(f + '.mp4')}" muted loop playsinline preload="metadata"></video>${t ? `<figcaption><b>${esc(t)}</b>${esc(w || '')}</figcaption>` : ''}</figure>`;
  // [picture, title, where, plays here, or link]
  const OUT = [
    ['nasa', 'NASA Said No 11 Times and He Kept Going.', 'YouTube · Short', 'uh-nasa'], ['nasa', 'NASA Said No 11 Times', 'Instagram · Reel', 'uh-nasa'],
    ['pizza', 'Two Pizzas That Cost $400 Million', 'Instagram · Reel', 'uh-pizza'], ['publishers', 'The Man They Said No To', 'Instagram · Reel', 'uh-publishers'],
    ['publishers', 'More Than 20 Publishers Said No to Dune', 'YouTube · Short', 0, YT('sGV8fT34IOc')], ['tracked', 'This Is How They Tracked MH370', 'YouTube · Short', 'uh-tracked'],
    ['count', 'Start Counting', 'Instagram · Reel', 0, IG], ['film', 'The Missing Plane That Kept Talking', 'YouTube · Film, 14 min', 0, YT('6B7CPIonujg')],
    ['still-flying', 'MH370 Was Missing. It Was Still Flying.', 'YouTube · Short', 'uh-still-flying'], ['still-flying', 'It Was Still Flying', 'Instagram · Reel', 0, IG],
    ['stone', 'He Was Looking for a Stone. He Found Part of MH370.', 'YouTube · Short', 0, YT('o1k3oaXkeMs')], ['stone', 'He Was Looking for a Stone', 'Instagram · Reel', 0, IG],
    ['last', 'The Last Thing Flight 370 Ever Said', 'YouTube · Short', 0, YT('IuXGNsWsPLA')]];
  const row = v => { const i = OUT.indexOf(v), inner = `<img src="${M('row_' + v[0] + '.webp')}" alt="" loading="lazy"><span><b>${esc(v[1])}</b><small>${esc(v[2])}</small></span><i>${v[3] ? 'Watch' : 'Watch ↗'}</i>`;
    return `<li>${v[3] ? `<button data-go="watch:${i}">${inner}</button>` : `<a href="${v[4]}" target="_blank" rel="noopener">${inner}</a>`}</li>`; };
  const rows = f => `<ul class="ud-rows">${OUT.filter(f).map(row).join('')}</ul>`;
  const STAGES = [['Ideas', 3], ['Being made', 1], ['Waiting', 5], ['Scheduled', 10], ['Out', 13]];
  const EDITS = [['earth', 'One word in front of one thing'], ['years', 'Time you can see'], ['yes', 'A wall of NO, then one YES'], ['pizza', 'A price you can taste'], ['count', 'A number that grows'], ['missing', 'Mark it, then go black'], ['candle', 'A calm page'], ['black', 'Black before the big moment']];
  const TUNES = [['pizza', 'Two Pizzas That Cost $400 Million', '43 s'], ['mh370film', 'The MH370 film', 'The opening, 2 min 25 s']];
  const SOUNDS = [['hit_4', 'A heavy thing lands'], ['coin_3', 'One coin moves'], ['bag', 'A bag of money lands'], ['paper_6', 'Paper crumpled up'], ['tick_1', 'A small thing appears'], ['pull_2', 'A pull before the big moment']];
  const edits = () => `<div class="ud-clips">${EDITS.map(([f, t]) => clip('edit_' + f, t)).join('')}</div>`;
  const tunes = () => TUNES.map(([f, t, w]) => `<div class="ud-tune"><b>${esc(t)}</b><small>${w}</small><audio controls preload="none" src="${M('music_' + f + '.mp3')}"></audio></div>`).join('');
  const sounds = () => `<div class="ud-clips ud-snd">${SOUNDS.map(([f, t]) => `<button data-sound aria-label="Hear it: ${esc(t)}"><video src="${M('snd_' + f + '.mp4')}#t=1" playsinline preload="metadata"></video><span>${ico('play')}</span><b>${esc(t)}</b></button>`).join('')}</div>`;
  const loop = f => `<video src="${site('media/videos/' + f + '-loop.mp4')}" muted loop playsinline preload="metadata"></video>`;
  const chips = a => `<ul class="ud-chips">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  // the real lines of The Man They Said No To, and the second each one starts
  const LINES = [[.2, 'This is the man more than twenty publishers said no to.'], [3.6, 'They all said no to one of the best selling science fiction books on Earth.'], [8.4, 'His name is Frank Herbert.'], [15.9, 'Six years later, he had a giant book about a desert planet, and nobody wanted it.'], [21, 'One editor even admitted that he might be making the mistake of the decade.'], [25.5, 'And he was.'], [26.9, 'Then one company finally said yes. The problem is, it made repair manuals for cars.'], [41.7, 'And that book was Dune.']];
  const FACTS = [['More than 20 publishers said no', 'Wikipedia: Frank Herbert, Sterling Lanier'], ['The book took six years', 'Wikipedia: Dune (novel)'], ['The one that said yes made car manuals', 'Wikipedia: Dune (novel)'], ['Moving sand buried roads and houses in Oregon', 'OPB, National Geographic'], ['More than 12 million copies sold', 'filfre.net']];
  // [id, floor, name, what it does, how it thinks, what comes out]
  const DESKS = [
    ['boss', '', 'The Boss', 'Knows where every video is and hands it to the next desk.', ['One desk at a time', 'Oldest video first', 'Two fails and it asks me'], () => `<ol class="ud-path">${DESKS.slice(1).map(d => `<li><button data-go="desk:${d[0]}">${ico(d[0])}${d[2]}</button></li>`).join('')}</ol>`],
    ['scout', 'Ideas', 'Topic Scout', 'Finds small channels with one big video.', ['Under 1,000 subscribers', 'Over 10,000 views', 'Last 60 days'], () => `<div class="ud-funnel"><p><b>2,323</b>videos checked</p><p><b>8</b>shown to me</p><p><b>1</b>I pick</p></div>`],
    ['creative', 'Ideas', 'Creative Director', 'One page: the question, the feeling, the look.', ['One question, answered at the end', 'A new idea every time'], () => `<h4>The moments every new video has to live up to</h4>${edits()}`],
    ['script', 'Writing', 'Script Writer', 'Writes for someone who knows nothing about it.', ['Someone wants something within 5 seconds', 'The last line is written first'], () => `<div class="ud-script"><video controls playsinline preload="metadata" src="${site('media/videos/uh-publishers.mp4')}" poster="${site('media/img/uh-publishers.webp')}"></video><div><h4>Press a line to hear it</h4><ol>${LINES.map(([s, t]) => `<li><button data-at="${s}">${esc(t)}</button></li>`).join('')}</ol></div></div>`],
    ['fact', 'Writing', 'Fact Checker', 'Did not write the script, so it can doubt it.', ['No source, no line'], () => `<ul class="ud-facts">${FACTS.map(([a, b]) => `<li><b>${esc(a)}</b><small>${esc(b)}</small></li>`).join('')}</ul>`],
    ['designer', 'Studio', 'Designer', 'Photos, cut-outs, letters and the thumbnail.', ['One clear thing', 'Very few words', 'Mostly dark and empty'], () => `<div class="ud-thumbs">${[10, 7, 8, 9, 4].map(n => `<img src="${M('thumb_' + n + '.webp')}" alt="A video thumbnail" width="640" height="360">`).join('')}</div>`],
    ['animation', 'Studio', 'Animation Artist', 'Makes it move, on the spoken word.', ['Every place needs an action', 'Only the changed scene is made again'], () => `<h4>From the MH370 film</h4><div class="ud-clips ud-wide">${[2, 1, 3, 8, 4, 7, 5, 6, 9].map(n => `<figure><video src="${site(`media/videos/uh-clip-${n}.mp4`)}" muted loop playsinline preload="metadata"></video></figure>`).join('')}</div>`],
    ['sound', 'Studio', 'Sound Artist', 'Voice, music and real recordings.', ['Everything sits under the voice', 'No sound more than twice'], () => `<h4>Music</h4>${tunes()}<h4>Sounds, heard inside the pizza reel</h4>${sounds()}`],
    ['quality', 'Release', 'Quality Checker', 'Measures the finished video. A number passes or it goes back.', ['No opinions, only numbers'], () => `<div class="ud-script">${loop('uh-publishers')}<div><h4>Measured on The Man They Said No To</h4><div class="ud-funnel ud-pass"><p><b>157</b>words a minute</p><p><b>0.76 s</b>a picture stays</p><p><b>7 dB</b>music under the voice</p><p><b>2</b>real silences</p></div></div></div>`],
    ['me', 'Release', 'Me', 'The line stops here twice: at the sample and at the finished video.', ['Nothing goes out without my yes'], () => `<div class="ud-clips ud-three">${['uh-publishers', 'uh-nasa', 'uh-pizza'].map(loop).join('')}</div><div class="ud-yes"><button data-go="desk:publisher"><b>Yes</b>to the next desk</button><button data-go="desk:animation"><b>No</b>back to one desk, with a note</button></div>`],
    ['publisher', 'Release', 'Publisher', 'Title, description and the first comment.', ['The title says the goal', 'No names nobody knows'], () => `<h4>One story, a title for each place</h4><div class="ud-titles">${loop('uh-publishers')}<p><small>Instagram</small>The Man They Said No To</p><p><small>YouTube</small>More Than 20 Publishers Said No to Dune</p></div><div class="ud-titles">${loop('uh-nasa')}<p><small>Instagram</small>NASA Said No 11 Times</p><p><small>YouTube</small>NASA Said No 11 Times and He Kept Going.</p></div>`],
    ['analyst', 'Release', 'Video Analyst', 'Reads the numbers and sends one lesson back to the start.', ['One lesson per video', 'Says when it is too early to tell'], () => `<div class="ud-funnel"><p><b>Day 0</b>it goes out</p><p><b>Day 7</b>numbers are read</p><p><b>1 lesson</b>back to the first desk</p></div>`]];
  const MODELS = [['Bart Simpson Dance', 'vicente betoret ferrero', '9df81419b3574c0cade9e71429c0d7b3'], ['Cat box meme', 'Adrian.Alexis.Liberato', '107d19cd699b45a5a7683aa4f9ce0d0d'], ['Spike', 'shertiku', '8fa2ae5a36b5400f9dd66200c7d55107'], ['Peter Griffin', 'FVTVFan2023', 'fa2fe2a3bc284ce28c51172d99fbf216'], ['Capybara Profile', 'restore50', '3056f587e82f4a7f91cfa6ad313b3cbc'], ['Minion on steroid', 'lidas', 'b418d10cb97c4425b2d31a73111fbdb5'], ['Hatsune Miku Tentacles', 'KhangLe96', '19368aeca2424987908a83468bebe657'], ['Ice Bear', 'nissato', '77f6d43d4dc740dfb8a500743676a18c'], ['LeBron James', 'MadCatD', 'e3f881b452d544a49cba97bffee3f54d'], ['Nailong', 'okstepanova2012', 'd4617facf9574b45bc57c64e44497242'], ['freddy fazbear oh oh oh', 'Freddy Fazbear', 'a714e458cabb43debbca1d539fba34d7']];
  const tile = d => `<button class="ud-desk" data-go="desk:${d[0]}" style="--n:${DESKS.indexOf(d)}">${ico(d[0])}<b>${d[2]}</b></button>`;
  const PAGES = {
    pipeline: k => { const [name, n] = STAGES[k ?? 4], h = new Date().getHours();
      return `<div class="ud-card ud-hi"><h3>Good <em>${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}.</em></h3><span class="ud-ring"><b>46%</b>are out</span></div>
      <div class="ud-card"><h3>Pipeline</h3><div class="ud-stages">${STAGES.map(([t, c], i) => `<button data-go="pipeline:${i}" aria-pressed="${t === name}">${t} <b>${c}</b></button>`).join('')}</div></div>
      <div class="ud-card"><h3>${name} <small>${n}</small></h3>${name === 'Out' ? rows(() => true) : `<ul class="ud-rows ud-locked">${'<li><span><b></b><small></small></span></li>'.repeat(Math.min(n, 4))}</ul><p class="ud-secret">${ico('lock')}Secret until they are out</p>`}</div>`; },
    team: () => `<div class="ud-card"><h3>The Team</h3><figure class="ud-show"><video src="${site('media/videos/uh-team.mp4')}" poster="${site('media/img/uh-team.webp')}" muted loop playsinline preload="metadata" width="1200" height="914"></video></figure><p>Press a desk to see what it does.</p><div class="ud-floor ud-boss">${tile(DESKS[0])}</div>${['Ideas', 'Writing', 'Studio', 'Release'].map(f => `<h4>${f}</h4><div class="ud-floor">${DESKS.filter(d => d[1] === f).map(tile).join('')}</div>`).join('')}<details class="ud-credit"><summary>Who made the characters</summary><p>The characters belong to their owners and are here for fun. The 3D models are from Sketchfab, licence <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, made smaller for this scene: ${MODELS.map(([t, by, id]) => `<a href="https://sketchfab.com/3d-models/${id}" target="_blank" rel="noopener">${esc(t)}</a> by ${esc(by)}`).join(', ')}.</p></details></div>`,
    desk: id => { const i = DESKS.findIndex(d => d[0] === id), d = DESKS[i], nx = DESKS[(i + 1) % DESKS.length];
      return `<div class="ud-card ud-open"><div class="ud-bar"><button data-go="team">← The Team</button><button data-go="desk:${nx[0]}">${nx[2]} →</button></div><h3>${ico(d[0])}${d[2]}</h3><p class="ud-job">${esc(d[3])}</p>${chips(d[4])}${d[5]()}</div>`; },
    videos: () => `<div class="ud-card"><h3>Videos</h3>${rows(v => v[2].startsWith('YouTube'))}</div>`,
    instagram: () => `<div class="ud-card"><h3>Instagram</h3>${rows(v => v[2].startsWith('Instagram'))}</div>`,
    brain: () => `<div class="ud-card"><h3>Brain</h3><p>What I learned from my best video, kept where every desk reads it.</p><div class="ud-clips">${[['candle', 'It breathes', 'A busy moment, then a calm page.'], ['earth', 'One idea per shot', 'Background, word, picture.'], ['yes', 'Few colours', 'Green only for YES.'], ['black', 'Real silence', 'Right before the big moment.']].map(([f, t, w]) => clip('edit_' + f, t, w)).join('')}</div></div>`,
    sounds: () => `<div class="ud-card"><h3>Sounds</h3><h4>Music</h4>${tunes()}<h4>Heard inside the pizza reel</h4>${sounds()}</div>`,
    watch: i => { const v = OUT[i]; return `<div class="ud-card ud-open"><div class="ud-bar"><button data-go="pipeline">← Pipeline</button></div><h3>${esc(v[1])}</h3><video class="ud-watch" controls autoplay playsinline src="${site('media/videos/' + v[3] + '.mp4')}"></video></div>`; }
  };
  box.classList.add('ud');
  box.innerHTML = `<nav class="ud-side" aria-label="Dashboard"><p class="ud-logo"><img src="${M('logo.webp')}" alt="">Unread Half</p>${[['pipeline', 'Pipeline'], ['team', 'The Team'], ['videos', 'Videos'], ['instagram', 'Instagram'], ['brain', 'Brain'], ['sounds', 'Sounds']].map(([k, t]) => `<button data-go="${k}">${ico(k)}${t}</button>`).join('')}</nav><div class="ud-main" tabindex="-1"></div>`;
  const main = box.querySelector('.ud-main'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => isIntersecting && !calm ? v.play().catch(() => {}) : v.pause()), { threshold: .2 }); // silent clips only run while you can see them
  const show = (go, moved) => {
    const [page, arg] = go.split(':'), on = page === 'desk' ? 'team' : page === 'watch' ? 'pipeline' : page;
    io.disconnect(); main.innerHTML = PAGES[page](page === 'desk' ? arg : arg && +arg);
    box.querySelectorAll('.ud-side button').forEach(b => b.dataset.go === on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    main.querySelectorAll('video[loop]').forEach(v => { v.muted = true; io.observe(v); });
    if (!moved) return;
    main.focus({ preventScroll: true });
    const top = main.getBoundingClientRect().top; if (top < 70) (box.closest('#pScroll') || window).scrollBy({ top: top - 90, behavior: 'instant' }); // a shorter page must not leave you below it
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) show(b.dataset.go, true);
    else if (b.dataset.at) { const v = main.querySelector('.ud-script video'); v.currentTime = +b.dataset.at; v.play().catch(() => {}); }
    else if ('sound' in b.dataset) { const v = b.querySelector('video'); v.currentTime = 0; v.play().catch(() => {}); }
  });
  // music and videos take turns, like everywhere else on the site
  box.addEventListener('play', e => { if (!e.target.muted) box.querySelectorAll('audio,video:not([loop])').forEach(m => { if (m !== e.target) m.pause(); }); }, true);
  show(start);
  return box;
};
