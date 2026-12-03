/* chat_room.exe — Floppy, the xgassman.com helper bot.
   Everything runs in the visitor's browser. Nothing typed here is sent anywhere.

   To change what Floppy says, edit the lists below:
     GAMES      – the games Floppy knows about (names, nicknames, pitches)
     TOPICS     – keyword → replies
     FALLBACKS  – what Floppy says when it doesn't understand
     JOKES, REGULARS – jokes and the fake chat-room regulars
*/
(() => {
  'use strict';

  const BOT = 'Floppy';

  // ---------------------------------------------------------------- games
  const GAMES = [
    { id: 'superpets', name: 'Sawyer’s Skateboarding Superpets', url: '/superpets',
      words: ['superpets', 'superpet', 'skateboard', 'skate', 'sawyer', 'cats', 'cat', 'pets'],
      pitch: ['pixel cats on skateboards. double jump. flappy-bird energy. it slaps',
              'pick a pet (the snails are underrated) and skate the endless hallway'] },
    { id: 'hotdog', name: 'Da Chicago Pope Hot Dog Dropper Game', url: '/hot-dog-dropper',
      words: ['hot dog', 'hotdog', 'hot dogs', 'pope', 'chicago', 'dropper'],
      pitch: ['hot dogs. falling from the sky. exponential droppage is ON. no further questions',
              'inspired by Slick Willie 2.0 from 1995. catch the food, respect the pope'] },
    { id: 'wasteland', name: 'Wasteland', url: '/wasteland/',
      words: ['wasteland', 'waste', 'car', 'drive', 'driving', 'route 66', 'zombie', 'zombies'],
      pitch: ['drive a spiky car across the desert and blow up cacti. very relaxing',
              'gas, drift, guns. avoid the abyss. say hi to the jackalope'] },
    { id: 'cakeland', name: 'Cake Land', url: '/cake-land/',
      words: ['cake land', 'cakeland', 'cake', 'pancake', 'thunderman', 'hats'],
      pitch: ['an adventure starring Pancake and his bubble wand. collect hats! fear Mr. Thunderman!',
              'go fishing in the Syrup River. i hear the Mysterious Well talks'] },
    { id: 'dice', name: 'Dice', url: '/dice',
      words: ['dice', 'die', 'd20', 'd6', 'roll'],
      pitch: ['lost your dice? i got you. classic, vegas or DISCO mode',
              'roll up to ten dice. disco mode is not optional (it is optional)'] },
    { id: 'downhill', name: 'Downhill', url: '/downhill',
      words: ['downhill', 'ski', 'skiing', 'skifree', 'snow', 'slalom'],
      pitch: ['skiing! tricks! big air! a thing chases you after 1500 m. totally normal',
              'a love letter to SkiFree. watch out after 1500 m…'] },
    { id: 'spectrum', name: 'Spectrum Studio', url: '/spectrum-studio',
      words: ['spectrum', 'visualizer', 'music', 'winamp', 'audio', 'mic'],
      pitch: ['turn on your mic and the bars dance. winamp vibes, 100% llama approved',
              'a music visualizer with presets. try Neon City'] },
    { id: 'ideaboard', name: 'Idea Board', url: '/idea-board',
      words: ['idea board', 'ideaboard', 'ideas', 'stickies', 'sticky', 'notes', 'todo', 'to-do'],
      pitch: ['sticky notes for people who live in chrome tabs. saves in your browser',
              'pin notes, polaroids and fortune-cookie links. very corkboard'] },
    { id: 'langton', name: 'Langton’s Ant', url: '/langtons-ant',
      words: ['langton', 'ant', 'ants', 'conway', 'game of life', 'simulation'],
      pitch: ['two rules. ten thousand steps of chaos. then: a HIGHWAY. science!',
              'one ant, a grid, and existential questions. try 4 ants'] },
  ];

  // --------------------------------------------------------------- topics
  // Checked in order; first match wins. `re` is tested against the lowercased message.
  const TOPICS = [
    { re: /\b(hi|hello|hey|yo|sup|howdy|hiya|greetings)\b/, say: [
      'hi {nick}!! i’m Floppy, your helpful disk. type /help to see what i can do',
      'hello {nick}! welcome to #xgassman. may i interest you in a game? (/games)',
      'oh! a visitor! hi {nick}! *spins excitedly at 300 rpm*' ] },
    { re: /\b(help|what can you do|commands|how does this work)\b/, cmd: 'help' },
    { re: /\b(what should i play|which (one|game)|recommend|suggest|bored|something to play|play first)\b/, cmd: 'random-suggest' },
    { re: /\b(who (made|built|are you)|about|xgassman|michael|creator|author)\b/, say: [
      'xgassman made all of this! games, tools, toys. always making something',
      'i’m Floppy, the site’s helper disk. xgassman built everything else. i just hold 1.44 MB of enthusiasm' ] },
    { re: /\b(finished|done|complete|ready|unfinished)\b/, say: [
      'everything here is a work in progress…', 'finished? no. work in progress? yes. aren’t we all' ] },
    { re: /aren.?t we all/, say: [ 'we really are', '*nods in floppy*' ] },
    { re: /\b(how are you|how r u|hows it going|how’s it going|you ok)\b/, say: [
      'running great! no bad sectors today', 'a little fragmented but thriving', 'living my best 3.5-inch life' ] },
    { re: /\b(joke|funny|make me laugh)\b/, cmd: 'joke' },
    { re: /\b(thanks|thank you|thx|ty)\b/, say: [ 'anytime!! :)', 'you’re welcome {nick}! *saves this moment to disk*' ] },
    { re: /\b(bye|goodbye|cya|see ya|gtg|later)\b/, say: [ 'bye {nick}! come back soon!', 'ejecting… just kidding. bye!! :)' ] },
    { re: /\b(love|like|cool|awesome|nice|great|amazing|rad)\b/, say: [ 'right?? :D', 'i’ll tell xgassman you said that', 'aww *blushes in magnetic*' ] },
    { re: /\b(time|date|day)\b/, cmd: 'time' },
    { re: /\b(who are you|what are you|your name|floppy)\b/, say: [
      'i’m Floppy! a 3.5-inch floppy disk and your guide to xgassman.com',
      'Floppy. capacity 1.44 MB. dreams: unlimited' ] },
    { re: /\b(clippy|paperclip)\b/, say: [ 'never heard of him', 'i’m my own disk, thank you very much' ] },
    { re: /\b(sudo|admin|root|password|hack)\b/, say: [ 'nice try', 'access denied (politely)' ] },
    { re: /\bxyzzy\b/, say: [ 'nothing happens.' ] },
    { re: /\bhello,? world\b/, say: [ 'hello, world! (that’s my favorite program)' ] },
    { re: /\b(soy_game_4|dice_simulator_2|spectrum-studio_1|hotdog_drop|stickies)\.html\b/, say: [
      'ooh, an old file name! you’ve been here a while. those all redirect now' ] },
  ];

  const RUDE = /\b(stupid|dumb|hate you|shut up|idiot|suck|sucks)\b/;

  const FALLBACKS = [
    'hmm, my read head skipped on that one. try /help?',
    '404: answer not found',
    'brb, defragging',
    'i’m just a floppy disk, {nick}. try asking about a game!',
    'interesting… *whirrs thoughtfully*',
    'not sure! but have you tried /random?',
    'that’s above my 1.44 MB pay grade',
  ];

  const JOKES = [
    'why did the floppy disk go to therapy? too many bad sectors',
    'i tried to save the world but it said “disk full”',
    'my favorite music genre? disk-o',
    'there are 10 kinds of people: those who get binary and those who don’t',
    'why don’t hot dogs ever win races? they always ketchup. (sorry)',
    'i would tell you a UDP joke but you might not get it',
  ];

  // fake chat-room regulars
  const REGULARS = {
    'dial_up_dan':   ['anyone else hear the modem noise in their sleep', 'the hot dog game broke my high score again', 'brb mom needs the phone line', 'just got 41 kph in wasteland. personal best'],
    'geocities_gal': ['my homepage has 3 under construction gifs and i’m proud of it', 'disco dice is the only dice', 'has anyone found the talking well in cake land', 'langton’s ant is my zen garden'],
    'n00b_42':       ['how do i double jump', 'wait the snails can skateboard??', 'what’s a floppy disk', 'lol'],
    'Shopgirl':       ['does anyone else just like reading the chat and not talking', 'the idea board is basically my bookstore to-do list', 'cake land feels like a little cozy shop', 'hello NY152 :)'],
    'NY152':          ['hi Shopgirl', 'you’ve got… a new high score on hot dog dropper', 'is there a coffee shop in cake land? asking for me', 'the fountain in cake land is very new york'],
    'Acid Burn':      ['wasteland on hard mode or don’t bother', 'my drift game is unmatched', 'spectrum studio on neon city is the only correct preset', 'Zero Cool, still slow i see'],
    'Zero Cool':      ['i just beat Acid Burn’s wasteland distance', 'langton’s ant highway at step 10,000. called it', 'who keeps resetting the dice in vegas mode', 'mess with the best, lose to the rest. (in downhill)'],
    'Lord Nikon':     ['i memorized every hat price in cake land', 'remember: the yeti shows up after 1500 m', 'the 3rd cat in superpets has the best jump', 'photographic memory, terrible at dice'],
    'Crash Override': ['crashed into a cactus. on purpose. for science', 'the TNT crates in wasteland are a gift', 'who wants to race downhill', 'Acid Burn is just lucky'],
    'Cereal Killer':  ['eating cereal and playing hot dog dropper. balanced breakfast', 'the pope game is a spiritual experience', 'snails on skateboards is peak cinema', 'whoa. the floppy disk talks'],
    'Phantom Phreak': ['the spectrum visualizer reacts to my modem screech', 'i put the mic next to my dial tone. art', 'anyone else hear the hold music in their head', 'phreaking out over these dice rolls'],
    'The Plague':     ['i’m watching all of you', 'i have root on the idea board. jk. or am i', 'your high scores are adorable', 'there is no escaping Mr. Thunderman'],
    'Ruthless':       ['no mercy in disco dice', 'i skip the tutorial. always', 'wasteland zombies didn’t stand a chance', 'top score or nothing'],
    'DarkXWolf17':    ['awoooo', 'langton’s ant at 3am hits different', 'just found a jackalope in wasteland', 'brb parents said get off the internet'],
    'Neo':            ['what if the ant is the one simulating us', 'i don’t dodge cacti. i don’t have to', 'red dice or blue dice', 'there is no high score'],
  };

  // ---------------------------------------------------------------- state
  const $ = id => document.getElementById(id);
  const log = $('chat-log'), form = $('chat-form'), input = $('chat-in'), typing = $('chat-typing'), floppy = $('floppy');
  if (!log || !form) return;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  let nick = store.get('xg-nick') || 'visitor';
  let sound = store.get('xg-beep') === 'on';
  let muted = store.get('xg-chat-mute') === 'on';
  let lastTyped = 0, busy = false, ambientCount = 0;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fill = t => t.replace(/\{nick\}/g, nick);

  // --------------------------------------------------------------- output
  function line(who, text, cls) {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    if (who) { const b = document.createElement('b'); b.textContent = '<' + who + '> '; p.appendChild(b); }
    if (text instanceof Node) p.appendChild(text); else p.appendChild(document.createTextNode(text));
    log.appendChild(p);
    while (log.children.length > 80) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
    return p;
  }
  const sys = t => line('', '*** ' + t, 'sys');

  function gameLink(g) {
    const f = document.createDocumentFragment();
    const a = document.createElement('a');
    a.href = g.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = g.name;
    f.append('opening ', a, ' ✨');
    return f;
  }

  function beep() {
    if (!sound || muted) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      const ctx = beep.ctx || (beep.ctx = new C());
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'square'; o.frequency.value = 880;
      g.gain.setValueAtTime(0.05, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.13);
    } catch (e) {}
  }

  // Floppy "types" before speaking
  function say(text, delay) {
    busy = true;
    const ms = delay != null ? delay : Math.min(1800, 450 + String(text).length * 18);
    typing.textContent = BOT + ' is typing…';
    floppy && floppy.classList.add('talk');
    setTimeout(() => {
      typing.textContent = '';
      floppy && floppy.classList.remove('talk');
      line(BOT, typeof text === 'string' ? fill(text) : text, 'bot');
      beep();
      busy = false;
    }, ms);
  }

  // ------------------------------------------------------------- commands
  function findGame(q) {
    q = q.toLowerCase().trim();
    if (!q) return null;
    const has = w => new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + 's?($|[^a-z0-9])').test(q);
    return GAMES.find(g => g.id === q || g.words.some(has)) || null;
  }

  function play(g) {
    say(gameLink(g), 500);
    try { window.open(g.url, '_blank', 'noopener'); } catch (e) {}
  }

  const COMMANDS = {
    help() {
      say('i can: /games · /play <game> · /random · /roll 2d6 · /joke · /nick <name> · /me <action> · /beep · /mute · /clear. or just chat!', 400);
    },
    games() {
      say('the disk contains: ' + GAMES.map(g => g.name).join(' · ') + '. say /play <name>!', 400);
    },
    play(arg) {
      const g = findGame(arg);
      if (!g) return say(arg ? 'hmm, i can’t find “' + arg + '” on this disk. try /games' : 'play what? try /play wasteland');
      play(g);
    },
    random() { play(pick(GAMES)); },
    'random-suggest'() {
      const g = pick(GAMES);
      say(pick(['try ' + g.name + '! ', 'my pick: ' + g.name + '. ', 'today feels like a ' + g.name + ' day. ']) + pick(g.pitch) + ' (/play ' + g.id + ')');
    },
    roll(arg) {
      const m = (arg || '2d6').toLowerCase().match(/^(\d{0,2})d(\d{1,3})$/);
      if (!m) return say('dice format is like /roll 2d6 or /roll d20');
      const n = Math.min(Math.max(parseInt(m[1] || '1', 10), 1), 20), s = Math.min(Math.max(parseInt(m[2], 10), 2), 100);
      const r = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * s));
      say('🎲 ' + n + 'd' + s + ': ' + r.join(', ') + (n > 1 ? ' = ' + r.reduce((a, b) => a + b, 0) : '') +
          (s === 20 && r.includes(20) ? ' — NAT 20!!' : ''), 600);
    },
    joke() { say(pick(JOKES)); },
    nick(arg) {
      const n = (arg || '').replace(/[^\w\-. ]/g, '').trim().slice(0, 16);
      if (!n) return say('usage: /nick yourname');
      const old = nick; nick = n; store.set('xg-nick', n);
      sys(old + ' is now known as ' + n);
      say(pick(['nice to meet you, {nick}!', 'saved to disk: {nick} ✓', 'i’ll remember you, {nick}!']));
    },
    me(arg) { if (arg) line('', '* ' + nick + ' ' + arg, 'sys'); },
    mute() { setMute(!muted); },
    beep() {
      sound = !sound; store.set('xg-beep', sound ? 'on' : 'off');
      say(sound ? 'beep sounds ON 🔊' : 'beep sounds off 🔇', 300); if (sound) setTimeout(beep, 400);
    },
    clear() { log.textContent = ''; sys('chat cleared'); },
    time() {
      const d = new Date();
      say('it’s ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + ' on ' + d.toLocaleDateString([], { weekday: 'long' }) + '. perfect time for a game');
    },
  };

  // --------------------------------------------------------------- brain
  function respond(raw) {
    const msg = raw.trim();
    if (!msg) return;

    if (msg.startsWith('/')) {
      const [c, ...rest] = msg.slice(1).split(/\s+/);
      const fn = COMMANDS[c.toLowerCase()];
      return fn ? fn(rest.join(' ')) : say('unknown command /' + c + '. try /help');
    }

    const t = msg.toLowerCase();
    if (RUDE.test(t)) return say(pick(['beep boop, let’s keep it friendly :)', 'ouch. my label is peeling. be nice!']));

    // "play X" / "open X" in plain words
    const pm = t.match(/\b(?:play|open|launch|start)\s+(?:the\s+)?(.+)/);
    if (pm) { const g = findGame(pm[1]); if (g) return play(g); }

    // a game mentioned by name
    const g = findGame(t);
    if (g && !/\b(hi|hello|hey)\b/.test(t)) return say(pick(g.pitch) + ' (/play ' + g.id + ')');

    for (const topic of TOPICS) {
      if (topic.re.test(t)) return topic.cmd ? COMMANDS[topic.cmd]() : say(pick(topic.say));
    }
    say(pick(FALLBACKS));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.slice(0, 200);
    if (!v.trim()) return;
    input.value = '';
    lastTyped = Date.now();
    if (!v.trim().startsWith('/me ')) line(nick, v, 'you');
    respond(v);
  });
  input.addEventListener('input', () => { lastTyped = Date.now(); });

  // ------------------------------------------------------- ambient chatter
  const names = Object.keys(REGULARS);
  const here = new Set(), said = new Set();
  function ambient() {
    const quiet = Date.now() - lastTyped < 20000;
    if (!muted && !document.hidden && !busy && !quiet && ambientCount < 12) {
      const who = pick(names);
      if (!here.has(who)) { here.add(who); sys(who + ' has joined #xgassman'); }
      else if (Math.random() < 0.15) { here.delete(who); sys(who + ' has left (connection reset by peer)'); }
      else {
        const left = REGULARS[who].filter(l => !said.has(l));
        if (!left.length) { here.delete(who); sys(who + ' has left (ping timeout)'); ambientCount++; return setTimeout(ambient, 18000 + Math.random() * 22000); }
        const l = pick(left); said.add(l);
        line(who, l, 'reg');
        if (Math.random() < 0.35) setTimeout(() => !busy && say(pick(['lol', 'same', ':)', 'so true', 'wait really?', '+1'])), 1200);
      }
      ambientCount++;
    }
    setTimeout(ambient, 18000 + Math.random() * 22000);
  }

  // ---------------------------------------------------------------- mute
  // Muted: the regulars stop chatting and no beeps. Floppy still answers you.
  const muteBtn = $('chat-mute');
  function setMute(on, quietly) {
    muted = on; store.set('xg-chat-mute', on ? 'on' : 'off');
    if (muteBtn) { muteBtn.setAttribute('aria-pressed', String(on)); muteBtn.innerHTML = on ? '&#x1F507; Muted' : '&#x1F50A; Mute'; muteBtn.title = on ? 'Unmute the chat room' : 'Mute the chat room'; }
    if (!quietly) sys(on ? 'chat muted. the room goes quiet 🔇' : 'chat unmuted 🔊');
  }
  muteBtn && muteBtn.addEventListener('click', () => setMute(!muted));
  setMute(muted, true);

  // --------------------------------------------------------------- blink
  setInterval(() => {
    if (!floppy) return;
    floppy.classList.add('blink'); setTimeout(() => floppy.classList.remove('blink'), 140);
  }, 3800);

  // ---------------------------------------------------------- konami code
  const K = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let k = 0;
  document.addEventListener('keydown', e => {
    k = (e.key === K[k] || e.key.toLowerCase() === K[k]) ? k + 1 : (e.key === K[0] ? 1 : 0);
    if (k === K.length) {
      k = 0;
      document.body.classList.remove('konami'); void document.body.offsetWidth; document.body.classList.add('konami');
      say('↑↑↓↓←→←→BA detected. +30 lives. you are now legally a gamer', 300);
    }
  });

  // --------------------------------------------------------------- start
  setTimeout(() => {
    sys(BOT + ' has joined #xgassman');
    const back = store.get('xg-nick');
    say(back ? 'welcome back, {nick}!! *happy disk noises* (/help for commands)'
             : 'hi! i’m Floppy, the site’s helper disk. ask me what to play, or type /help');
    setTimeout(ambient, 15000);
  }, 1200);
})();
