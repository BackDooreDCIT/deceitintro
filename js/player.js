/* Music player.
 *
 * Two data sources, both optional. `artist` must match a panel's data-artist
 * exactly -- that is what routes an entry into an artist folder. Anything whose
 * artist has no folder still shows in music/, which lists everything.
 *
 * ALBUMS render as collapsible groups; TRACKS are loose singles listed under
 * them. Every track needs a `title` and exactly one source:
 *
 *   { platform: 'youtube',    id:    'VIDEO_ID' }
 *   { platform: 'soundcloud', url:   'https://soundcloud.com/user/track' }
 *   { platform: 'bandcamp',   album: 'ALBUM_ID', track: 'TRACK_ID' }   // track optional
 *
 * Add `by: 'Someone'` to a track to credit it to a different artist than the
 * album's -- useful for guests and various-artists releases. It always shows.
 *
 * Nothing third-party loads until a track is actually clicked.
 *
 * "autoplay next" advances within the list a track was started from, using
 * SoundCloud's FINISH event or YouTube's ENDED state. Bandcamp exposes no
 * playback events, so Bandcamp tracks cannot trigger the next one.
 */

var ALBUMS = [
  {
    artist: "xi", title: "Parousia", year: 2011,
    tracks: [
    { title: "Parousia", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129396' },
    { title: "Finder keepers", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129390' },
    { title: "Evolve Cybernation", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129366' },
    { title: "PEACE BREAKER", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129348' },
    { title: "Blue Zenith", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129339' },
    { title: "Mirage Garden", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129327' },
    { title: "Ascension to Heaven", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129321' },
    { title: "Breakthrough Atmosphere", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129315' },
    { title: "Halcyon", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129309' },
    { title: "Beatrice", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129297' },
    { title: "Sedap Malam", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129288' },
    { title: "FREEDOM DiVE\u2193", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688129267' },
    ]
  },
  {
    artist: "xi", title: "World Fragments", year: 2015,
    tracks: [
    { title: "Aragami", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143949' },
    { title: "Double Helix", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143931' },
    { title: "Tiferet", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143910' },
    { title: "ANiMA", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143907' },
    { title: "over the top", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143886' },
    { title: "Dreadnought", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143862' },
    { title: "Siva", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143844' },
    { title: "Hesperides", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143823' },
    { title: "World Fragments I", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143805' },
    { title: "World Fragments II", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143796' },
    { title: "World Fragments III", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143793' },
    { title: "Another Halcyon", platform: 'soundcloud', url: 'https://api.soundcloud.com/tracks/soundcloud%3Atracks%3A688143781' },
    ]
  },
  {
    artist: 't+pazolite', title: "KAKATTEKOYEAH!!!!", year: 2014,
    tracks: [
    { title: "OPENING", by: "t+pazolite feat. \u304b\u307c\u3061\u3083", platform: 'bandcamp', album: '2474607785', track: '2991059830' },
    { title: "sideflip", by: "C-Show", platform: 'bandcamp', album: '2474607785', track: '823823965' },
    { title: "NAughty ADventure", by: "t+pazolite", platform: 'bandcamp', album: '2474607785', track: '1738769195' },
    { title: "All I Need", by: "aran", platform: 'bandcamp', album: '2474607785', track: '2919539783' },
    { title: "Luv Again", by: "t+pazolite", platform: 'bandcamp', album: '2474607785', track: '3575195568' },
    { title: "Akihabara Warriors", by: "RoughSketch & uno with \u3061\u3088\u3053", platform: 'bandcamp', album: '2474607785', track: '1760844086' },
    { title: "Otsukimi PARTY HARD", by: "t+pazolite feat. \u306a\u306a\u3072\u3089", platform: 'bandcamp', album: '2474607785', track: '1161632360' },
    { title: "MariannE", by: "Yooh", platform: 'bandcamp', album: '2474607785', track: '2166995271' },
    { title: "Bad Boy\u2019s missa", by: "t+pazolite", platform: 'bandcamp', album: '2474607785', track: '601307085' },
    { title: "\u307b\u3057\u306e\u3082\u308a\u3073\u3068", by: "cosMo@\u66b4\u8d70P", platform: 'bandcamp', album: '2474607785', track: '33130859' },
    { title: "Count down 321", by: "t+pazolite", platform: 'bandcamp', album: '2474607785', track: '1864888484' },
    { title: "ENDING", by: "t+pazolite feat. \u304b\u307c\u3061\u3083", platform: 'bandcamp', album: '2474607785', track: '3368515601' },
    ]
  },
];

var TRACKS = [
  // { artist: 'xi', title: 'FREEDOM DiVE', platform: 'youtube', id: '...' },
];


(function () {
  var mounts = document.querySelectorAll('[data-player]');
  if (!mounts.length) return;

  var STORE_KEY = 'deceit:autoplay';
  var autoplay = false;
  try { autoplay = localStorage.getItem(STORE_KEY) === '1'; } catch (e) {}

  var openStage = null;   // only one embed plays at a time
  var current = null;     // { ctx, index } of whatever is playing
  var uid = 0;

  /* ---- lazily loaded platform APIs ---- */

  var scripts = {};
  function loadScript(src) {
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise(function (resolve, reject) {
      var el = document.createElement('script');
      el.src = src;
      el.async = true;
      el.onload = resolve;
      el.onerror = reject;
      document.head.appendChild(el);
    });
    return scripts[src];
  }

  var ytReady = null;
  function ensureYT() {
    if (ytReady) return ytReady;
    ytReady = new Promise(function (resolve) {
      if (window.YT && window.YT.Player) return resolve();
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof prev === 'function') prev();
        resolve();
      };
      loadScript('https://www.youtube.com/iframe_api');
    });
    return ytReady;
  }

  /* ---- embeds ---- */

  function embedFor(track) {
    var frame = document.createElement('iframe');
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('allow', 'autoplay; encrypted-media; fullscreen');
    frame.setAttribute('title', track.title);
    frame.className = 'player-frame player-frame--' + track.platform;

    if (track.platform === 'youtube') {
      frame.src = 'https://www.youtube-nocookie.com/embed/' + track.id +
                  '?autoplay=1&rel=0&modestbranding=1&enablejsapi=1';
    } else if (track.platform === 'soundcloud') {
      frame.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(track.url) +
                  '&color=%23ffffff&auto_play=true&visual=false&hide_related=true' +
                  '&show_comments=false&show_user=false&show_reposts=false&show_teaser=false';
    } else if (track.platform === 'bandcamp') {
      // size=large + artwork=small is the 120px bar with cover art on the left,
      // which matches the soundcloud widget's height
      frame.src = 'https://bandcamp.com/EmbeddedPlayer/album=' + track.album + '/' +
                  (track.track ? 'track=' + track.track + '/' : '') +
                  'size=large/artwork=small/tracklist=false' +
                  '/bgcol=000000/linkcol=ffffff/transparent=true/';
    } else {
      return null;
    }
    return frame;
  }

  /* Calls onEnd once the track finishes. Bandcamp has no event API. */
  function watchEnd(frame, track, onEnd) {
    if (track.platform === 'soundcloud') {
      loadScript('https://w.soundcloud.com/player/api.js').then(function () {
        if (!window.SC || !window.SC.Widget) return;
        window.SC.Widget(frame).bind(window.SC.Widget.Events.FINISH, onEnd);
      })['catch'](function () {});
    } else if (track.platform === 'youtube') {
      ensureYT().then(function () {
        new window.YT.Player(frame, {
          events: {
            onStateChange: function (e) {
              if (e.data === window.YT.PlayerState.ENDED) onEnd();
            }
          }
        });
      })['catch'](function () {});
    }
  }

  /* ---- playback ---- */

  function idleInto(stage) {
    stage.innerHTML = '';
    var p = document.createElement('p');
    p.className = 'player-idle';
    p.textContent = 'select a track to play';
    stage.appendChild(p);
  }

  function clearMarks() {
    var marked = document.querySelectorAll('.player-track[aria-current]');
    Array.prototype.forEach.call(marked, function (b) { b.removeAttribute('aria-current'); });
  }

  function play(ctx, index) {
    var track = ctx.tracks[index];
    var frame = embedFor(track);
    if (!frame) return;

    if (openStage && openStage !== ctx.stage) idleInto(openStage);

    clearMarks();
    ctx.buttons[index].setAttribute('aria-current', 'true');

    ctx.stage.innerHTML = '';
    ctx.stage.appendChild(frame);
    openStage = ctx.stage;
    current = { ctx: ctx, index: index };

    watchEnd(frame, track, function () {
      if (!autoplay) return;
      // ignore a stale event from a track the user has already moved on from
      if (!current || current.ctx !== ctx || current.index !== index) return;
      if (index + 1 < ctx.tracks.length) play(ctx, index + 1);
    });
  }

  /* ---- rendering ---- */

  function trackRow(ctx, index) {
    var track = ctx.tracks[index];
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'player-track';

    var num = document.createElement('span');
    num.className = 'player-num';
    num.textContent = (index < 9 ? '0' : '') + (index + 1);

    var name = document.createElement('span');
    name.className = 'player-name';
    // `by` credits an individual track (a guest or a various-artists release) and
    // always shows; the routing artist only shows in the unfiltered music/ listing
    var credit = track.by || (ctx.showArtist ? track.artist : '');
    if (credit) {
      var by = document.createElement('span');
      by.className = 'player-by';
      by.textContent = credit + ' \u2014 ';
      name.appendChild(by);
    }
    name.appendChild(document.createTextNode(track.title));

    var tag = document.createElement('span');
    tag.className = 'player-tag';
    tag.textContent = track.platform;

    btn.appendChild(num);
    btn.appendChild(name);
    btn.appendChild(tag);
    btn.addEventListener('click', function () { play(ctx, index); });

    ctx.buttons[index] = btn;
    li.appendChild(btn);
    return li;
  }

  function albumBlock(album, stage, showArtist) {
    var wrap = document.createElement('div');
    wrap.className = 'album';

    var listId = 'album-' + (++uid);
    var ctx = { tracks: album.tracks, buttons: [], stage: stage, showArtist: false };

    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'album-head';
    head.setAttribute('aria-expanded', 'false');
    head.setAttribute('aria-controls', listId);

    var marker = document.createElement('span');
    marker.className = 'album-marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = '\u25b8';

    var title = document.createElement('span');
    title.className = 'album-title';
    if (showArtist && album.artist) {
      var by = document.createElement('span');
      by.className = 'album-by';
      by.textContent = album.artist + ' \u2014 ';
      title.appendChild(by);
    }
    title.appendChild(document.createTextNode(album.title));

    var meta = document.createElement('span');
    meta.className = 'album-meta';
    meta.textContent = (album.year ? album.year + ' \u00b7 ' : '') +
                       album.tracks.length + (album.tracks.length === 1 ? ' track' : ' tracks');

    head.appendChild(marker);
    head.appendChild(title);
    head.appendChild(meta);

    var ol = document.createElement('ol');
    ol.className = 'album-tracks';
    ol.id = listId;
    ol.hidden = true;
    album.tracks.forEach(function (_, i) { ol.appendChild(trackRow(ctx, i)); });

    head.addEventListener('click', function () {
      var open = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', open ? 'false' : 'true');
      marker.textContent = open ? '\u25b8' : '\u25be';
      ol.hidden = open;
    });

    wrap.appendChild(head);
    wrap.appendChild(ol);
    return wrap;
  }

  function toggleRow() {
    var label = document.createElement('label');
    label.className = 'player-toggle';

    var input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = autoplay;

    var box = document.createElement('span');
    box.className = 'player-box';
    box.setAttribute('aria-hidden', 'true');

    var text = document.createElement('span');
    text.textContent = 'autoplay next';

    input.addEventListener('change', function () {
      autoplay = input.checked;
      try { localStorage.setItem(STORE_KEY, autoplay ? '1' : '0'); } catch (e) {}
      // keep every panel's toggle in step
      var all = document.querySelectorAll('.player-toggle input');
      Array.prototype.forEach.call(all, function (i) { i.checked = autoplay; });
    });

    label.appendChild(input);
    label.appendChild(box);
    label.appendChild(text);
    return label;
  }

  function build(mount) {
    var who = mount.dataset.artist || '';
    var match = function (e) { return !who || e.artist === who; };

    var albums = ALBUMS.filter(match);
    var singles = TRACKS.filter(match);

    var stage = document.createElement('div');
    stage.className = 'player-stage';
    mount.appendChild(stage);

    if (!albums.length && !singles.length) {
      var empty = document.createElement('p');
      empty.className = 'player-empty';
      empty.textContent = '// nothing here yet \u2014 add albums or tracks in js/player.js';
      stage.appendChild(empty);
      return;
    }

    idleInto(stage);
    mount.appendChild(toggleRow());

    albums.forEach(function (album) { mount.appendChild(albumBlock(album, stage, !who)); });

    if (singles.length) {
      if (albums.length) {
        var label = document.createElement('p');
        label.className = 'player-label';
        label.textContent = 'singles';
        mount.appendChild(label);
      }
      var ctx = { tracks: singles, buttons: [], stage: stage, showArtist: !who };
      var ol = document.createElement('ol');
      ol.className = 'player-list';
      singles.forEach(function (_, i) { ol.appendChild(trackRow(ctx, i)); });
      mount.appendChild(ol);
    }
  }

  Array.prototype.forEach.call(mounts, build);
})();
