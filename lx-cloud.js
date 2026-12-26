/*!
 * @name 落雪云更新音源(实测)
 * @description 启动自动拉取服务器最新实测音源配置，桌面端云端换源即时生效，移动端内置兜底+更新提醒
 * @version 2026.12.26
 * @author ql-lx-source
 * @homepage https://github.com/moxi5445/lx-music-cloud
 *
 * 固定导入地址（永久有效）：https://raw.githubusercontent.com/moxi5445/lx-music-cloud/main/lx-cloud.js
 * 运行时配置通道（按序回退）：raw.githubusercontent / cdn.jsdelivr / fastly.jsdelivr / gh-proxy / ghproxy
 *
 * 由 ql-lx-source 1.3.2 于 2026-12-26 23:00:03 自动生成
 * 成员仅收录当轮五平台真实取链成功者（平台:实测最高音质）：
 *   1. 宇宙音源（实测 酷我:flac24bit/酷狗:flac24bit/QQ音乐:flac24bit/网易云:flac24bit，41.3分）
 *   2. 万象音乐源（自填密钥）（实测 酷我:flac24bit/酷狗:flac/网易云:flac24bit/咪咕:flac，37.3分）
 *   3. 仓库音源整合（实测 酷我:flac24bit/酷狗:flac/QQ音乐:flac24bit/网易云:flac，37.3分）
 */
'use strict';
(function () {
  var LX = globalThis.lx;
  if (!LX || !LX.EVENT_NAMES || typeof LX.on !== 'function' || typeof LX.send !== 'function') return;
  var E = LX.EVENT_NAMES;
  var QORDER = ['128k', '320k', 'flac', 'flac24bit'];
  var QRANK = { '128k': 1, '320k': 2, 'flac': 3, 'flac24bit': 4 };
  var P_ALIAS = { git: 'kg', kgdb: 'kg' };
  var Q_ALIAS = { hires: 'flac24bit', master: 'flac24bit', zida: 'flac', atmos: 'flac', dolby: 'flac' };
  var PNAME = { kw: '酷我音乐', kg: '酷狗音乐', tx: 'QQ音乐', wy: '网易云音乐', mg: '咪咕音乐' };
  var URL_RE = new RegExp('^https?://', 'i');
  var MEMBERS = [{"n":"宇宙音源","v":"1.0.3","a":"Toskysun","s":41.29,"caps":{"kw":4,"kg":4,"tx":4,"wy":4}},{"n":"万象音乐源（自填密钥）","v":"1.5.0","a":"万象整合","s":37.28,"caps":{"kw":4,"kg":3,"wy":4,"mg":3}},{"n":"仓库音源整合","v":"v1.0.0","a":"pdone","s":37.27,"caps":{"kw":4,"kg":3,"tx":4,"wy":3}}];
  var REAL_GLOBAL = globalThis;
  var states = [];

  // 成员脚本产生的未处理异常不得影响聚合本体（typeof 探测，避免宿主无此 API 时引用报错）
  if (typeof addEventListener === 'function') {
    try {
      addEventListener('unhandledrejection', function (ev) { try { if (ev && ev.preventDefault) ev.preventDefault(); } catch (e) {} });
      addEventListener('error', function (ev) { try { if (ev && ev.preventDefault) ev.preventDefault(); } catch (e) {} }, true);
    } catch (e) {}
  }

  function canonQ(q) {
    if (QRANK[q]) return q;
    var c = Q_ALIAS[String(q).toLowerCase()];
    return c || null;
  }
  function canonP(k) {
    if (k === 'kw' || k === 'kg' || k === 'tx' || k === 'wy' || k === 'mg') return k;
    return P_ALIAS[k] || null;
  }

  var NOOP = function () {};
  var CONSOLE_KEYS = ['log', 'info', 'warn', 'error', 'debug', 'group', 'groupEnd', 'groupCollapsed', 'time', 'timeEnd', 'table', 'trace', 'count', 'assert', 'dir'];

  // 注入给成员的 lx 外观：事件与请求全部走真实宿主，但 on/send 被成员私用拦截
  function makeFacade(st) {
    return {
      EVENT_NAMES: E,
      version: LX.version,
      env: LX.env,
      currentScriptInfo: { name: st.m.n, description: '', version: st.m.v, author: st.m.a, homepage: '', rawScript: '' },
      request: function () { return LX.request.apply(LX, arguments); },
      on: function (ev, cb) { if (ev === E.request && typeof cb === 'function') st.handler = cb; },
      send: function (ev, data) {
        if (ev === E.inited && data) st.sources = data.sources || data;
        return Promise.resolve();
      },
      utils: LX.utils,
    };
  }

  // 成员私有沙箱：原型委托真实全局（setTimeout/Promise 等照常可用），
  // 自有属性注入 lx/globalThis/window/self/global/console，隔离污染与反调试改写
  function makeSandbox(lx) {
    var sb;
    try { sb = Object.create(REAL_GLOBAL); } catch (e) { sb = {}; }
    var quiet = {};
    for (var i = 0; i < CONSOLE_KEYS.length; i++) quiet[CONSOLE_KEYS[i]] = NOOP;
    function def(name, value) {
      try {
        Object.defineProperty(sb, name, { value: value, writable: true, configurable: true, enumerable: true });
      } catch (e) { try { sb[name] = value; } catch (e2) {} }
    }
    def('console', quiet);
    def('lx', lx);
    def('globalThis', sb);
    def('window', sb);
    def('self', sb);
    def('global', sb);
    sb.console = quiet;
    return sb;
  }

    (function () {
    var st = { m: MEMBERS[0], handler: null, sources: null };
    states.push(st);
    var lx = makeFacade(st);
    var sb = makeSandbox(lx);
    try {
      (function (lx, window, self, global, globalThis, console) {
/*!
 * @name 宇宙音源
 * @author Toskysun
 * @description 超级无敌究极至尊拼好源！交流群：1064805856。
 * @version 1.0.3
 */
;(function () {
  'use strict'
  const { EVENT_NAMES, on, send, request, utils } = globalThis.lx
  const enc = encodeURIComponent
  const names = { tx: 'QQ音乐', wy: '网易云音乐', kw: '酷我音乐', kg: '酷狗音乐', mg: '咪咕音乐', qs: '汽水音乐' }
  const qqLevels = { '128k': 6, '320k': 8, flac: 10, flac24bit: 10, hires: 14, atmos: 13, atmos_plus: 16, master: 14 }
  const rates = { '128k': 128, '320k': 320, flac: 740 }
  const cache = new Map()
  const pending = new Map()
  const cooldown = new Map()

  function get(url, headers = {}) {
    const timeout = url.startsWith(xhBase) ? 8500 : /vkeys\.cn|haitangw\./.test(url) ? 6000 : 4000
    return new Promise((resolve, reject) => {
      let cancel
      const timer = setTimeout(() => {
        reject(Error('请求超时'))
        if (typeof cancel === 'function') cancel()
      }, timeout)
      try {
        cancel = request(url, { method: 'GET', headers, timeout }, (err, response, body) => {
          clearTimeout(timer)
          if (err || response?.statusCode >= 400) {
            if (url.startsWith(xhBase) && [401, 403].includes(response?.statusCode)) cache.delete('xh-session')
            return reject(Error('接口不可用'))
          }
          let data = response?.body ?? body
          if (typeof data === 'string') {
            try { data = JSON.parse(data) } catch {}
          }
          resolve(data)
        })
      } catch (err) {
        clearTimeout(timer)
        reject(err)
      }
    })
  }

  function audioResult(root, url) {
    const data = root?.data
    const parts = [data?.data, data, root, data?.extra, root?.extra].filter(Boolean)
    url = url || parts.find(x => typeof x.url === 'string')?.url
    const param = name => {
      const match = typeof url === 'string' && url.match(new RegExp('[?&]' + name + '=([^&#]+)', 'i'))
      if (!match) return ''
      try { return decodeURIComponent(match[1]) } catch { return '' }
    }
    const ekey = parts.map(x => x.ekey || x.eKey).find(x => typeof x === 'string' && x.trim()) || param('ekey')
    const format = parts.find(x => typeof x.format === 'string' && x.format)?.format || param('format')
    const protectedStream = parts.some(x => [1, '1', true, 'true'].includes(x.encrypted))
    return { url, ekey, format, protectedStream }
  }

  function validate(value, q) {
    const { url, ekey, format, protectedStream } = typeof value === 'string' ? audioResult(null, value) : value
    if (typeof url !== 'string' || url.length > 2048 || !/^https?:\/\/[^\s/?#]+\/[^\s]+$/i.test(url)) throw Error('无播放地址')
    const ext = url.split(/[?#]/)[0].match(/\.([\w]+)$/)?.[1]?.toLowerCase() || ''
    const declared = String(format || '').toLowerCase().replace(/^\./, '')
    const encrypted = [ext, declared].find(f => /^(mflac0?|mgg[01]?|mmp[34]|qmc(flac|ogg|[023]))$/.test(f))
    if (/^(jpg|jpeg|png|webp|gif|html?|json|lrc)$/.test(ext)) throw Error('非音频')
    if (!q.endsWith('k') && [ext, declared].some(f => /^(mp3|aac|m4a|ogg|mgg[01]?|mmp[34]|qmcogg|wma|opus|mp4)$/.test(f))) throw Error('音质不符')
    const key = typeof ekey === 'string' ? ekey.trim() : ''
    if ((encrypted || protectedStream) && key.length < 32) throw Error('加密音频缺少有效 ekey')
    if (key.length >= 32) return { url, ekey: key, format: encrypted || declared || ext, quality: q }
    return url
  }

  function cached(key, load) {
    const hit = cache.get(key)
    if (hit && hit.until > Date.now()) return hit.url
    if (!pending.has(key)) {
      const result = load().then(url => {
        if (cache.size >= 160) cache.delete(cache.keys().next().value)
        cache.set(key, { url, until: Date.now() + 120000 })
        return url
      }).finally(() => pending.delete(key))
      pending.set(key, result)
    }
    return pending.get(key)
  }

  function qq(id, q, level = qqLevels[q]) {
    return cached(JSON.stringify(['vkeys', id, level]), async () => {
      const item = await qqUrl(id, q, level)
      validate(item, q)
      return item
    })
  }

  async function qqUrl(id, q, level) {
    const result = await get('https://api.vkeys.cn/music/tencent/song/link?mid=' + id + '&quality=' + level)
    const data = result.data
    if (data?.songMID && enc(data.songMID) !== id) throw Error('歌曲不符')
    const kbps = parseInt(data?.kbps, 10)
    if (kbps && kbps < (q === '128k' ? 110 : q === '320k' ? 270 : 330)) throw Error('码率偏低')
    return audioResult(result, data?.url || data?.link)
  }

  function normalize(value) {
    return String(value || '').replace(/&amp;/g, '&').replace(/\s+/g, '').toLowerCase()
  }

  function matches(m, name, singer, seconds) {
    const duration = /^\d+:\d+$/.test(m.interval) ? m.interval.split(':').reduce((a,b) => a * 60 + Number(b), 0) : 0
    return normalize(name) === normalize(m.name) && normalize(singer) === normalize(m.singer) &&
      (!duration || !seconds || Math.abs(duration - seconds) <= 5)
  }

  async function matchNetease(m) {
    const query = '?type=1&limit=20&s=' + enc(m.name + ' ' + m.singer)
    for (const path of ['get', 'get/web']) {
      try {
        const data = await get('https://music.163.com/api/search/' + path + query)
        const hit = data.result.songs.find(x => matches(m, x.name, x.artists.map(a => a.name).join('、'), x.duration / 1000))
        if (hit?.id) return enc(hit.id)
      } catch {}
    }
    throw Error('网易云无匹配版本')
  }

  async function miguInfo(m) {
    const id = m.copyrightId
    if (!id || (m.name && m.singer)) return m
    const data = await get('https://c.musicapp.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceType=2&copyrightId=' + enc(id))
    const song = data.resource?.find(x => String(x.copyrightId) === String(id))
    if (!song?.songName || !song.singer) throw Error('咪咕歌曲信息不完整')
    if ((m.name && normalize(m.name) !== normalize(song.songName)) ||
        (m.singer && normalize(m.singer) !== normalize(song.singer))) throw Error('咪咕歌曲信息不符')
    return { ...m, name: song.songName, singer: song.singer }
  }

  async function matchKugou(m, q) {
    const data = await get('https://songsearch.kugou.com/song_search_v2?page=1&pagesize=20&keyword=' + enc(m.name + ' ' + m.singer))
    const hit = data.data.lists.find(x => matches(m, x.SongName, x.SingerName, x.Duration))
    const field = { '128k': 'FileHash', '320k': 'HQFileHash', flac: 'SQFileHash' }[q]
    if (!hit?.[field] || (m.hash && normalize(m.hash) !== normalize(hit.FileHash))) throw Error('酷狗无匹配版本')
    return kugou({ _types: { [q]: { hash: hit[field] } } }, q)
  }

  async function matchQQ(m) {
    if (!m.name || !m.singer) throw Error('缺少匹配信息')
    const data = await get('https://c.y.qq.com/soso/fcgi-bin/client_search_cp?format=json&p=1&n=10&w=' + enc(m.name + ' ' + m.singer))
    const hit = data.data.song.list.find(x => matches(m, x.songname, x.singer.map(a => a.name).join('、'), x.interval))
    if (!hit?.songmid) throw Error('未找到同一版本')
    return enc(hit.songmid)
  }

  async function luna(id, q, endpoint) {
    const data = await get('https://beta-luna.douyin.com/luna/h5/' + endpoint + '?track_id=' + id + '&device_platform=web')
    const player = (data.seo_track || data).track_player
    const raw = player.video_model || player.videoModel
    const model = typeof raw === 'string' ? JSON.parse(raw) : raw
    const quality = q === '320k' ? 'highest' : 'higher'
    const item = model.video_list.find(x => x.video_meta?.quality === quality)
    return item?.main_url || item?.backup_url
  }

  async function kugou(m, q) {
    const hash = m._types?.[q]?.hash || (q === '128k' ? m.hash : null)
    if (!hash) throw Error('缺少对应音质哈希')
    const key = utils.crypto.md5(hash + 'kgcloudv2')
    const data = await get('https://trackercdn.kugou.com/i/v2/?cdnBackup=1&behavior=download&pid=1&cmd=21&appid=1001&hash=' + enc(hash) + '&key=' + enc(key))
    const urls = data.mp3Url || data.url || data.data?.url
    return audioResult(data, Array.isArray(urls) ? urls[0] : urls)
  }

  const xhBase = 'https://yy.kxwa.top/lx/api/'
  const xhHeaders = { 'User-Agent': 'lx-music', 'X-Client': 'LX-Music-Mobile' }
  const device = 'lx-online-' + Math.random().toString(36).slice(2, 12)

  async function xinghai(source, m, q) {
    const songmid = m.songmid || m.id || m.hash
    const params = source === 'kg'
      ? { source, quality: q, songmid, albumId: m.albumId || '', mainHash: m.hash || '' }
      : { source, name: m.name || '', singer: m.singer || '', songmid, interval: m.interval || '', albumName: m.albumName || '', quality: q }
    const hash = m._types?.[q]?.hash
    if (source === 'kg' && hash) params.hash = hash
    const query = Object.keys(params).map(k => k + '=' + enc(params[k])).join('&')
    const token = await cached('xh-session', async () => {
      const ticket = await get(xhBase + 'token.php?device_id=' + device, xhHeaders)
      if (!ticket?.data?.token) throw Error('会话不可用')
      return ticket.data.token
    })
    return cached('xh:' + query, async () => {
      const result = await get(xhBase + '?' + query, { ...xhHeaders, 'X-Token': token })
      if (result.code === 401 || result.code === 403) cache.delete('xh-session')
      if (result.code !== 200 || (result.quality && result.quality !== q) || (source === 'kw' && q === 'hires' && result.quality !== q)) throw Error('未取得指定音质')
      const item = audioResult(result)
      if (source === 'kw' && !item.ekey && item.url?.startsWith(xhBase + 'kwplay.php?') &&
          (result.encrypted || item.format === 'mflac')) {
        const header = await get(item.url, { Range: 'bytes=0-3' })
        const magic = typeof header === 'string' ? header.slice(0, 4)
          : String.fromCharCode(...new Uint8Array(header).slice(0, 4))
        if (magic !== 'fLaC') throw Error('无法确认代理音频格式')
        item.format = 'flac'
        item.protectedStream = false
      }
      validate(item, q)
      return item
    })
  }

  async function originalTrack(id) {
    const page = await get('https://beta-luna.douyin.com/luna/h5/seo_track?track_id=' + id + '&device_platform=web')
    const vid = page.seo_track?.track?.vid
    if (!vid) throw Error('没有汽水资源编号')
    const ticket = await get('https://api-vehicle.volcengine.com/v1/video/url?video_id=' + enc(vid) + '&codec_type=6&format_type=0',
      { 'User-Agent': 'okhttp/3.12.13', Accept: 'application/json' })
    const data = ticket.data
    const model = typeof data.video_model === 'string' ? JSON.parse(data.video_model) : data.video_model
    const tracks = Object.values(model.video_list || {})
    const urls = Object.values(data.video_list || {})
    const index = tracks.findIndex(x => x.quality === 'original' && x.vtype === 'wav' && (!x.encryption_method || x.encryption_method === 'none'))
    if (index < 0 || tracks.length !== urls.length) throw Error('没有原始 WAV')
    return urls[index]?.main_url || urls[index]?.backup_url
  }

  async function miguNative(m, q) {
    const song = m.songmid || m.songId
    const tone = { '128k': 'PQ', '320k': 'HQ', flac: 'SQ' }[q]
    const result = await get('https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.4?netType=01&resourceType=2&songId=' + enc(song) + '&toneFlag=' + tone,
      { 'User-Agent': 'okhttp/3.12.12', channel: '014000D' })
    if (result.data?.audioFormatType !== tone) throw Error('咪咕未返回指定档位')
    return audioResult(result)
  }

  const netease = {
    official: async (id, q) => {
      const result = await get('https://music.163.com/api/song/enhance/player/url?ids=%5B' + id + '%5D&br=' + rates[q] * 1000)
      const row = result.data[0]
      if (row.freeTrialInfo || row.br < rates[q] * 1000) throw Error('试听或降档')
      return audioResult(result, row.url)
    },
    bai: async (id, q) => audioResult(await get('http://106.55.0.102/baimusic/musicurl.php?source=wy&musicId=' + id + '&quality=' + q)),
    gd: async (id, q) => audioResult(await get('https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=' + id + '&br=' + rates[q])),
    haitang: async id => audioResult(await get('https://musicapi.haitangw.net/music/wy_song_kw.php?id=' + id + '&level=lossless')),
    bugpk: async id => audioResult(await get('https://api.bugpk.com/api/163_music?ids=' + id + '&level=standard&type=json')),
    meting: (id, q) => 'https://api.qijieya.cn/meting/?server=netease&type=url&id=' + id + '&br=' + rates[q],
    outer: id => 'https://music.163.com/song/media/outer/url?id=' + id + '.mp3'
  }

  const byQuality = {
    '128k': ['official', 'gd', 'bai', 'bugpk', 'outer', 'meting'],
    '320k': ['bai', 'official', 'gd', 'meting'],
    flac: ['gd', 'bai', 'haitang']
  }

  function routes(source, m, q) {
    const list = []
    const add = (name, run) => list.push({ name, run })
    const raw = m.songmid || m.trackId || m.songId || m.id
    const id = enc(source === 'kw' ? String(raw || '').replace(/^MUSIC_/, '') : raw || '')
    if (source === 'mg' && (m.songmid || m.songId)) add('miguNative', () => miguNative(m, q))
    if (id && source === 'wy' && !rates[q]) {
      const level = q === 'master' ? 'master' : 'atmos'
      add('baiHD', () => netease.bai(id, level))
      add('xinghai', () => xinghai(source, m, level))
      return list
    }
    if (source === 'kg' && !rates[q]) {
      const level = q === 'hires' || q === 'flac24bit' ? 'master' : q
      if (m.hash) add('xinghai', () => xinghai(source, m, level))
      return list
    }
    if (id && source === 'qs' && q === 'master') {
      add('original', () => originalTrack(id))
      return list
    }
    if (id && source === 'wy') {
      for (const name of byQuality[q] || []) add(name, () => netease[name](id, q))
    }
    if (id && source === 'kw' && !rates[q]) {
      add('xinghaiKw', () => xinghai('kw', { ...m, songmid: decodeURIComponent(id) }, q === 'flac24bit' ? 'hires' : q))
      return list
    }
    if (id && source === 'kw') {
      const br = { '128k': '128kmp3', '320k': '320kmp3', flac: '2000kflac' }[q]
      const mobile = async url => {
        const result = await get(url)
        const data = result.data
        if (data.rid && enc(String(data.rid).replace(/^MUSIC_/, '')) !== id) throw Error('歌曲不符')
        if (!(Number(data.bitrate) >= (q === '128k' ? 120 : q === '320k' ? 280 : 400))) throw Error('码率偏低')
        return audioResult(result)
      }
      add('jiakong', () => mobile('https://mobi.kuwo.cn/mobi.s?f=web&rid=' + id + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1'))
      add('kuwoMobile', () => mobile('https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + id + '&br=' + br))
      add('kuwo', () => mobile('http://mobi.kuwo.cn/mobi.s?f=web&user=0&source=__8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + id + '&br=' + br))
      if (q === 'flac') {
        const lossless = async host => {
          const result = await get('https://' + host + '/music/kw.php?type=json&id=' + id + '&level=lossless')
          const data = result.data || result
          if (data.rid && enc(String(data.rid).replace(/^MUSIC_/, '')) !== id) throw Error('歌曲不符')
          const item = audioResult(result)
          if (!item.ekey && !/\.flac(?:[?#]|$)/i.test(item.url) && item.format !== 'flac') throw Error('未确认无损格式')
          return item
        }
        add('haitangFlac', () => lossless('musicapi.haitangw.net'))
        add('haitangMirrorFlac', () => lossless('music.haitangw.cc'))
        add('xinghaiKw', () => xinghai('kw', { ...m, songmid: decodeURIComponent(id) }, q))
      }
      if (q === '128k') {
        add('haitangMirror', async () => (await get('https://music.haitangw.cc/music/kw.php?type=json&id=' + id)).data.url)
        add('nmobiBackup', () => mobile('http://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + id + '&br=' + br))
        add('kuwoAnti', async () => (await get('http://antiserver.kuwo.cn/anti.s?type=convert_url3&rid=MUSIC_' + id + '&format=mp3')).url)
        if (m.name && m.singer) add('oiKuwo', async () => {
          const query = enc(m.name + ' ' + m.singer)
          const { data } = await get('https://oiapi.net/api/Kuwo?msg=' + query + '&n=1&br=7')
          if (enc(String(data.rid).replace(/^MUSIC_/, '')) !== id || !matches(m, data.song, data.singer, Number(data.time))) throw Error('版本不符')
          if (Number(data.bitrate) < 120) throw Error('码率偏低')
          return data.url
        })
        add('haitangKw', async () => (await get('https://musicapi.haitangw.net/music/kw.php?type=json&id=' + id + '&level=standard')).data.url)
      }
    }
    if (source === 'kg' && (m._types?.[q]?.hash || (q === '128k' && m.hash))) add('kugou', () => kugou(m, q))
    if (source === 'qs' && id) {
      for (const endpoint of ['track_v2', 'seo_track']) add(endpoint, () => luna(id, q, endpoint))
      if (q === '128k') add('share', async () => {
        const html = await get('https://music.douyin.com/qishui/share/track?track_id=' + id)
        const raw = html.match(/_ROUTER_DATA\s*=\s*(\{[\s\S]*?\});/)
        return JSON.parse(raw[1]).loaderData.track_page.audioWithLyricsOption.url
      })
    }
    if (source === 'tx' && id) {
      add('qq', () => qq(id, q))
      if (q === '320k') add('qqOgg', () => qq(id, q, 9))
    }
    if (source !== 'tx' && source !== 'qs' && m.name && m.singer) {
      let matched
      const match = () => matched || (matched = matchQQ(m))
      add('sameSong', async () => qq(await match(), q))
      if (q === '320k') add('sameSongOgg', async () => qq(await match(), q, 9))
    }
    if (m.name && m.singer && rates[q] && source !== 'qs') {
      if (source !== 'wy') {
        let match
        const wyId = () => match || (match = matchNetease(m))
        for (const name of byQuality[q].slice(0, 2)) add('wy-' + name, async () => netease[name](await wyId(), q))
      }
      if (!m._types?.[q]?.hash && (source !== 'kg' || q !== '128k')) add('kgMatch', () => matchKugou(m, q))
    }
    return list
  }

  async function resolve(source, m, q) {
    const key = source + ':' + q + ':'
    const song = source === 'mg' ? await miguInfo(m) : m
    const chain = routes(source, song, q)
    const active = item => (cooldown.get(key + item.name) || 0) > Date.now()
    chain.sort((a,b) => Number(active(a)) - Number(active(b)))
    const deadline = Date.now() + 14000
    for (const item of chain) {
      if (Date.now() > deadline) break
      try {
        const url = validate(await item.run(), q)
        cooldown.delete(key + item.name)
        return url
      } catch {
        cooldown.set(key + item.name, Date.now() + 30000)
      }
    }
    throw Error(names[source] + ' ' + q + ' 无可用链接')
  }

  const sources = {}
  for (const source of Object.keys(names)) {
    const qualitys = source === 'qs' ? ['128k', '320k', 'master']
      : source === 'tx' ? Object.keys(qqLevels)
      : source === 'kw' ? [...Object.keys(rates), 'flac24bit', 'hires']
      : ['wy', 'kg'].includes(source) ? [...Object.keys(rates), 'flac24bit', 'hires', 'atmos', 'master']
      : Object.keys(rates)
    sources[source] = { name: names[source], type: 'music', actions: ['musicUrl'], qualitys }
  }
  on(EVENT_NAMES.request, async ({ source, action, info }) => {
    const q = info?.type || '320k'
    if (action !== 'musicUrl' || !sources[source]?.qualitys?.includes(q)) throw Error('不支持的请求')
    const m = info.musicInfo || {}
    const key = JSON.stringify([source,q,m.songmid,m.songId,m.id,m.hash,m.trackId,m.copyrightId,m.albumId,m.name,m.singer,m.interval,m._types?.[q]?.hash])
    return cached(key, () => resolve(source, m, q))
  })
  send(EVENT_NAMES.inited, { status: true, sources })
})()

      }).call(sb, lx, sb, sb, sb, sb, sb.console);
    } catch (e) { st.handler = null; }
  })();
  (function () {
    var st = { m: MEMBERS[1], handler: null, sources: null };
    states.push(st);
    var lx = makeFacade(st);
    var sb = makeSandbox(lx);
    try {
      (function (lx, window, self, global, globalThis, console) {
/**
 * @name 万象音乐源（自填密钥）
 * @description 基于万象数据API (api.vsaa.cn) 的音乐解析源，需填写自己的密钥。支持网易云/酷我/酷狗/咪咕/汽水/QQ/B站/JOOX。
 * @version 1.5.0
 * @author 万象整合
 */
const { EVENT_NAMES, request, on, send } = globalThis.lx

// ⚠️ 在此行填写你的万象 API 密钥后导入
const API_KEY = 'sk-aa8dc0a2a6c9560df7fbb1a36b603d5c'

function hasKey() {
  return typeof API_KEY === 'string' && API_KEY.trim().length > 0
}
const API_BASE = 'https://api.vsaa.cn/api/music/'

const PLATFORM_MAP = {
  wy: 'wangyi',
  kw: 'kuwo',
  kg: 'kugou',
  mg: 'migu',
  qs: 'soda',
  tx: 'qq',
  bili: 'bili',
  joox: 'joox',
}

const QUALITY_MAP = {
  wangyi: {
    '128k': '128k', '320k': '320k', flac: 'flac',
    flac24bit: 'hires', hires: 'hires', master: 'hires',
    atmos: 'hires', atmos_plus: 'hires', jymaster: 'hires', sky: 'hires', jyeffect: 'hires',
  },
  kuwo: {
    '128k': '128k', '320k': '320k', flac: 'flac',
    flac24bit: 'flac24bit', hires: 'flac24bit', master: 'flac24bit',
    atmos: 'flac24bit', atmos_plus: 'flac24bit',
  },
  kugou: {
    '128k': '128k', '320k': '320k', flac: 'flac',
    flac24bit: 'flac24bit', hires: 'flac24bit', master: 'flac24bit',
    atmos: 'flac24bit', atmos_plus: 'flac24bit',
  },
  migu: {
    '128k': 'PQ', '320k': 'HQ', flac: 'SQ',
    flac24bit: 'ZQ24', hires: 'ZQ24', master: 'ZQ32',
    atmos: 'ZQ24', atmos_plus: 'ZQ32', jymaster: 'ZQ32', sky: 'ZQ24', jyeffect: 'ZQ24',
  },
  soda: {
    '128k': '128k', '320k': '320k', flac: 'flac',
    flac24bit: 'flac', hires: 'flac', master: 'flac',
    atmos: 'flac', atmos_plus: 'flac', jymaster: 'flac', sky: 'flac', jyeffect: 'flac',
  },
  qq: {
    '128k': '128k', '320k': '320k', flac: 'flac',
    flac24bit: 'flac24bit', hires: 'hires', master: 'hires',
    atmos: 'hires', atmos_plus: 'hires', jymaster: 'hires', sky: 'hires', jyeffect: 'hires',
  },
  bili: {
    '128k': '128k', '320k': '320k', flac: '320k',
    flac24bit: '320k', hires: '320k', master: '320k',
    atmos: '320k', atmos_plus: '320k', jymaster: '320k', sky: '320k', jyeffect: '320k',
  },
  joox: {
    '128k': '128k', '320k': '320k', flac: 'flac',
    flac24bit: 'flac', hires: 'flac', master: 'flac',
    atmos: 'flac', atmos_plus: 'flac', jymaster: 'flac', sky: 'flac', jyeffect: 'flac',
  },
}

function httpRequest(url, options) {
  options = options || { method: 'GET' }
  return new Promise(function (resolve, reject) {
    request(url, Object.assign({ timeout: 15000 }, options), function (err, res) {
      if (err) return reject(new Error('请求错误: ' + (err.message || err)))
      let body = res && res.body
      if (typeof body === 'string') {
        const t = body.trim()
        if (t.charAt(0) === '{' || t.charAt(0) === '[') {
          try { body = JSON.parse(t) } catch (e) {}
        }
      }
      resolve({ statusCode: (res && res.statusCode) || 0, headers: (res && res.headers) || {}, body: body })
    })
  })
}

async function httpGet(url, params, headers) {
  let full = url
  if (params) {
    const qs = Object.keys(params)
      .filter(function (k) { return params[k] !== undefined && params[k] !== null })
      .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]) })
      .join('&')
    if (qs) full += (url.indexOf('?') >= 0 ? '&' : '?') + qs
  }
  const opts = { method: 'GET' }
  if (headers) opts.headers = headers
  const res = await httpRequest(full, opts)
  if (res.statusCode >= 400) throw new Error('HTTP ' + res.statusCode)
  return res.body
}

function idOf(mi, source) {
  if (!mi) return ''
  let cand
  if (source === 'wy') {
    cand = mi.songmid || mi.id || ''
  } else if (source === 'kg') {
    cand = mi.hash || mi.songmid || mi.id || ''
  } else if (source === 'kw') {
    cand = mi.rid || mi.songmid || mi.id || ''
  } else if (source === 'mg') {
    cand = mi.songmid || mi.copyrightId || mi.id || ''
  } else if (source === 'bili') {
    cand = mi.bvid || mi.songmid || mi.id || ''
  } else if (source === 'joox') {
    cand = mi.songmid || mi.encodeSongId || mi.id || ''
  } else {
    cand = mi.songmid || mi.id || ''
  }
  return String(cand).replace(/^(kw_|qq_|wy_|kg_|mg_|qs_)/, '')
}

async function fetchMusicSource(platform, id, apiQuality) {
  const data = await httpGet(API_BASE + platform + '/index.php', {
    action: 'musicSource',
    id: id,
    key: API_KEY,
    quality: apiQuality,
  })
  return data && typeof data === 'object' ? data : null
}

async function searchBestId(platform, musicInfo) {
  const rawTitle = musicInfo.title || musicInfo.name || ''
  const rawArtist = musicInfo.artist || musicInfo.singer || ''
  const title = String(rawTitle).replace(/[（(][^）)]*[）)]/g, '').trim()
  const artist = String(rawArtist).split(/[\/&、,，]/)[0].trim()
  const kwList = []
  const push = function (s) { s = String(s || '').trim(); if (s && kwList.indexOf(s) < 0) kwList.push(s) }
  if (platform === 'joox') {
    push(artist); push(title); push([title, artist].filter(Boolean).join(' '))
  } else {
    push([title, artist].filter(Boolean).join(' ')); push(title); push(artist)
  }
  if (!kwList.length) return ''
  let arr = []
  for (let ki = 0; ki < kwList.length; ki++) {
    let data
    try {
      data = await httpGet(API_BASE + platform + '/index.php', {
        action: 'search', keyword: kwList[ki], type: 'music', key: API_KEY,
      })
    } catch (e) { data = null }
    const list = (data && data.data) || []
    if (list.length) { arr = list; break }
  }
  if (!arr.length) return ''
  const wt = title.toLowerCase()
  const wa = artist.toLowerCase()
  let best = null
  let bestScore = -1
  for (let i = 0; i < arr.length && i < 10; i++) {
    const it = arr[i]
    const rTitle = String(it.title || it.name || '').toLowerCase()
    const rArtist = String(it.artist || it.singer || '').toLowerCase()
    let score = 0
    if (rTitle === wt) score += 3
    else if (rTitle.indexOf(wt) >= 0 || wt.indexOf(rTitle) >= 0) score += 1
    if (wa && (rArtist.indexOf(wa) >= 0 || wa.indexOf(rArtist) >= 0)) score += 2
    if (score > bestScore) { bestScore = score; best = it }
  }
  const pick = best || arr[0]
  if (!pick) return ''
  if (platform === 'joox') return String(pick.id || pick.encodeSongId || pick.songmid || '')
  if (platform === 'bili') return String(pick.id || pick.bvid || '')
  return String(pick.id || '')
}

function pickUrl(data) {
  if (!data) return ''
  if (data.error) throw new Error('万象: ' + data.error)
  if (data.msg) throw new Error('万象: ' + data.msg)
  if (data.errcode) throw new Error('万象: ' + (data.msg || ('errcode ' + data.errcode)))
  const url = data.url
  if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return ''
  return url
}

async function handleGetMusicUrl(source, musicInfo, quality) {
  if (!hasKey()) throw new Error('未填写万象密钥')

  const platform = PLATFORM_MAP[source]
  if (!platform) throw new Error('不支持的音源: ' + source)

  const id = idOf(musicInfo, source)
  const qMap = QUALITY_MAP[platform] || {}
  const apiQuality = qMap[quality] || qMap['320k'] || '320k'

  let url = ''
  let directError = null
  if (id) {
    const data = await fetchMusicSource(platform, id, apiQuality)
    try {
      url = pickUrl(data)
    } catch (e) {
      directError = e
    }
  }

  if (!url && (platform === 'migu' || platform === 'joox' || platform === 'bili')) {
    const sid = await searchBestId(platform, musicInfo)
    if (sid && sid !== id) {
      const data2 = await fetchMusicSource(platform, sid, apiQuality)
      url = pickUrl(data2)
    } else if (directError) {
      throw directError
    }
  }

  if (!url) {
    if (directError) throw directError
    throw new Error('万象未返回有效链接')
  }
  return url
}

const sourceConfig = {
  wy: {
    name: '网易云 · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires'],
  },
  kw: {
    name: '酷我 · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit'],
  },
  kg: {
    name: '酷狗 · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac'],
  },
  mg: {
    name: '咪咕 · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires'],
  },
  qs: {
    name: '汽水 · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac'],
  },
  tx: {
    name: 'QQ · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac', 'flac24bit', 'hires'],
  },
  bili: {
    name: 'B站 · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k'],
  },
  joox: {
    name: 'JOOX · 万象',
    type: 'music',
    actions: ['musicUrl'],
    qualitys: ['128k', '320k', 'flac'],
  },
}

on(EVENT_NAMES.request, function (payload) {
  const action = payload && payload.action
  const source = payload && payload.source
  const info = payload && payload.info

  if (action !== 'musicUrl') {
    return Promise.reject(new Error('action 不支持: ' + action))
  }
  if (!info || !info.musicInfo) {
    return Promise.reject(new Error('请求参数不完整'))
  }
  if (!PLATFORM_MAP[source]) {
    return Promise.reject(new Error('不支持的音源: ' + source))
  }
  const quality = info.type || '320k'
  return handleGetMusicUrl(source, info.musicInfo, quality)
})

send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources: sourceConfig,
})

      }).call(sb, lx, sb, sb, sb, sb, sb.console);
    } catch (e) { st.handler = null; }
  })();
  (function () {
    var st = { m: MEMBERS[2], handler: null, sources: null };
    states.push(st);
    var lx = makeFacade(st);
    var sb = makeSandbox(lx);
    try {
      (function (lx, window, self, global, globalThis, console) {
/*!
 * @name 仓库音源整合
 * @description 把本仓库可用的多个音源合成一个，装一个就行，不用再装一堆音源逐个试。
 * 整合音源自身不提供音源，只负责在播放时向多个可用来源寻找播放链接：哪个来源先给出能正常播放的链接就用哪个，某个来源不行会自动换下一个。
 * 当本仓库收录的来源失效、恢复或新增时，仓库音源整合会同步更新，重新导入最新链接即可用上新版。
 * @version v1.0.0
 * @author pdone
 * @homepage https://github.com/pdone/lx-music-source
 * @preserve
 */
(function () {
  'use strict';
  var __modules = {};
  var __cache = {};
  function __load(id) {
    if (__cache[id]) return __cache[id].exports;
    var module = { exports: {} };
    __cache[id] = module;
    var fn = __modules[id];
    if (typeof fn !== 'function') throw new Error('模块不存在: ' + id);
    fn(module, module.exports);
    return module.exports;
  }
  __modules["constants"] = function (module, exports) {
'use strict';

var SUPPORTED_PLATFORMS = ['wy', 'tx', 'kw', 'kg', 'mg'];
var HOST_QUALITY_ORDER = ['128k', '320k', 'flac', 'flac24bit'];
var PLATFORM_NAMES = {
  wy: '网易云音乐',
  tx: 'QQ音乐',
  kw: '酷我音乐',
  kg: '酷狗音乐',
  mg: '咪咕音乐'
};
var QUALITY_MIN_KBPS = {
  '128k': 80,
  '320k': 180,
  flac: 400,
  flac24bit: 600
};
var DEFAULTS = {
  totalTimeoutMs: 8000,
  providerTimeoutMs: 4500,
  hedgeDelayMs: 1500,
  maxConcurrentProviders: 2,
  cacheTtlMs: 75000,
  cacheRecheckMs: 20000,
  cacheMaxEntries: 100,
  healthFailThreshold: 2,
  cooldownMs: 60000,
  validateHeadTimeoutMs: 3500,
  validateRangeTimeoutMs: 3500
};
var USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

module.exports = {
  SUPPORTED_PLATFORMS: SUPPORTED_PLATFORMS,
  HOST_QUALITY_ORDER: HOST_QUALITY_ORDER,
  PLATFORM_NAMES: PLATFORM_NAMES,
  QUALITY_MIN_KBPS: QUALITY_MIN_KBPS,
  DEFAULTS: DEFAULTS,
  USER_AGENT: USER_AGENT
};

  };
  __modules["entry"] = function (module, exports) {
'use strict';

var registry = __load("providers/index");
var schedulerModule = __load("scheduler");

var lx = globalThis.lx;
if (!lx || typeof lx.request !== 'function' || typeof lx.on !== 'function' || typeof lx.send !== 'function') {
  throw new Error('播放器未提供 LX 音源接口');
}

var scheduler = schedulerModule.createScheduler({
  providers: registry.providers,
  lx: lx
});

lx.on(lx.EVENT_NAMES.request, function (event) {
  if (!event || event.action !== 'musicUrl') {
    return Promise.reject(new Error('仅支持歌曲播放取链'));
  }
  var source = event.source;
  var info = event.info || {};
  var musicInfo = info.musicInfo || {};
  var quality = info.type || '128k';
  return scheduler.resolve(source, quality, musicInfo);
});

lx.send(lx.EVENT_NAMES.inited, {
  status: true,
  sources: registry.getDeclaredSources()
});

  };
  __modules["http"] = function (module, exports) {
'use strict';

var util = __load("util");

function statusError(statusCode) {
  if (statusCode === 403 || statusCode === 429) {
    return util.makeError('接口限流或拒绝访问', 'limited');
  }
  if (statusCode >= 500) return util.makeError('上游服务异常', 'network');
  return util.makeError('接口请求失败', 'business');
}

function requestOnce(lxRequest, url, options, abortSink) {
  var opts = options || {};
  var method = String(opts.method || 'GET').toUpperCase();
  var headers = {};
  Object.keys(opts.headers || {}).forEach(function (key) {
    headers[key] = opts.headers[key];
  });
  var body;
  if (opts.body !== undefined && opts.body !== null) {
    if (typeof opts.body === 'string') {
      body = opts.body;
    } else {
      body = JSON.stringify(opts.body);
      if (!util.getHeader(headers, 'content-type')) headers['Content-Type'] = 'application/json';
    }
  } else if (opts.form && typeof opts.form === 'object') {
    body = Object.keys(opts.form).map(function (key) {
      return encodeURIComponent(key) + '=' + encodeURIComponent(opts.form[key]);
    }).join('&');
    if (!util.getHeader(headers, 'content-type')) headers['Content-Type'] = 'application/x-www-form-urlencoded';
  }
  var timeoutMs = Number(opts.timeout) > 0 ? Number(opts.timeout) : 30000;
  return new Promise(function (resolve, reject) {
    var settled = false;
    var abortHandle = null;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      if (typeof abortHandle === 'function') {
        try { abortHandle(); } catch (e) {}
      }
      reject(util.makeError('请求超时', 'timeout'));
    }, timeoutMs);
    function finish(err, response) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) reject(err);
      else resolve(response);
    }
    try {
      abortHandle = lxRequest(url, {
        method: method,
        headers: headers,
        body: body,
        timeout: timeoutMs
      }, function (err, resp, respBody) {
        if (err) {
          var msg = String((err && err.message) || err || '');
          var kind = /timeout|abort|超时|已取消/i.test(msg) ? 'timeout' : 'network';
          finish(util.makeError('网络请求失败', kind));
          return;
        }
        resp = resp || {};
        var raw = resp.raw;
        var parsed = resp.body;
        if (parsed === undefined || parsed === null) parsed = respBody;
        if (typeof parsed === 'string') {
          raw = raw === undefined ? parsed : raw;
          var trimmed = parsed.trim();
          if (trimmed && (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[' || trimmed.charAt(0) === '"')) {
            try { parsed = JSON.parse(trimmed); } catch (e) {}
          }
        } else if (raw === undefined && typeof parsed === 'object') {
          try { raw = JSON.stringify(parsed); } catch (e) {}
        }
        finish(null, {
          statusCode: Number(resp.statusCode) || 0,
          statusMessage: resp.statusMessage || '',
          headers: resp.headers || {},
          bytes: typeof resp.bytes === 'number' ? resp.bytes : (raw ? raw.length : 0),
          raw: raw,
          body: parsed
        });
      });
      if (settled && typeof abortHandle === 'function') {
        try { abortHandle(); } catch (e) {}
      }
      if (typeof abortHandle === 'function' && Array.isArray(abortSink)) {
        abortSink.push(abortHandle);
      }
    } catch (e) {
      finish(util.makeError('宿主请求异常', 'network'));
    }
  });
}

function shouldDropSensitiveHeader(name) {
  return /cookie|authorization|x-card-key|x-token|x-api-key|x-license|token|apikey/i.test(String(name || ''));
}

function stripHeaders(headers, originA, originB) {
  var out = {};
  var sameOrigin = originA === originB;
  Object.keys(headers || {}).forEach(function (key) {
    if (!sameOrigin && shouldDropSensitiveHeader(key)) return;
    out[key] = headers[key];
  });
  return out;
}

function originOf(url) {
  var parsed = util.parseUrl(url);
  return parsed ? parsed.origin : '';
}

async function requestFollow(lxRequest, url, options, maxRedirects, abortSink) {
  var opts = options || {};
  var hops = typeof maxRedirects === 'number' ? maxRedirects : 3;
  var currentUrl = url;
  var currentOpts = {
    method: opts.method || 'GET',
    headers: Object.assign({}, opts.headers || {}),
    body: opts.body,
    form: opts.form,
    timeout: opts.timeout
  };
  for (var i = 0; i <= hops; i++) {
    var resp = await requestOnce(lxRequest, currentUrl, currentOpts, abortSink);
    resp.url = currentUrl;
    if (resp.statusCode >= 300 && resp.statusCode < 400) {
      var location = util.getHeader(resp.headers, 'location');
      if (!location) return resp;
      if (i >= hops) throw util.makeError('重定向次数过多', 'media');
      var nextUrl = util.resolveUrl(location, currentUrl);
      if (!nextUrl) return resp;
      var sameOrigin = originOf(currentUrl) === originOf(nextUrl);
      var nextHeaders = sameOrigin ? Object.assign({}, currentOpts.headers) : stripHeaders(currentOpts.headers, originOf(currentUrl), originOf(nextUrl));
      var nextMethod = currentOpts.method;
      var nextBody = currentOpts.body;
      var nextForm = currentOpts.form;
      if (currentOpts.method !== 'HEAD' && (resp.statusCode === 301 || resp.statusCode === 302 || resp.statusCode === 303)) {
        nextMethod = 'GET';
        nextBody = undefined;
        nextForm = undefined;
        delete nextHeaders['Content-Type'];
        delete nextHeaders['content-type'];
      }
      currentUrl = nextUrl;
      currentOpts = {
        method: nextMethod,
        headers: nextHeaders,
        body: nextBody,
        form: nextForm,
        timeout: currentOpts.timeout
      };
      continue;
    }
    return resp;
  }
  throw util.makeError('重定向次数过多', 'media');
}

function assertResponseOk(resp) {
  if (resp.statusCode >= 400) throw statusError(resp.statusCode);
  return resp;
}

module.exports = {
  statusError: statusError,
  requestOnce: requestOnce,
  requestFollow: requestFollow,
  assertResponseOk: assertResponseOk,
  originOf: originOf,
  stripHeaders: stripHeaders
};

  };
  __modules["providers/hyw"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var util = __load("util");

var CARD_KEY = '6C1F-53W0-GRKI-EVFG';

async function resolveHywNode(ctx, input) {
  var id;
  if (input.source === 'kg') {
    id = input.ids.hash || input.ids.songmid;
  } else {
    id = input.ids.songmid || input.ids.strMediaMid || input.ids.songId;
  }
  if (!id) throw util.makeError('缺少歌曲 ID', 'business');
  var url = 'http://103.79.184.97/api/music/url?source=' + encodeURIComponent(input.source) +
    '&songId=' + encodeURIComponent(id) +
    '&quality=' + encodeURIComponent(input.quality) +
    '&key=' + encodeURIComponent(CARD_KEY);
  var resp = await ctx.request(url, {
    method: 'GET',
    headers: {
      'User-Agent': constants.USER_AGENT,
      'X-Card-Key': CARD_KEY,
      Accept: 'application/json'
    },
    timeout: 4500
  });
  var body = util.parseJsonBody(resp, '共享节点接口');
  var resultUrl = util.pickUrl(body, [['url'], ['data', 'url']]);
  if (!resultUrl) throw util.makeError('共享节点接口无可用链接', 'business');
  return util.ensureHttpUrl(resultUrl, '共享节点接口');
}

var providers = [
  {
    id: 'hyw-node',
    upstream: 'hyw-node',
    requiresCredential: true,
    secrets: [CARD_KEY],
    platforms: {
      tx: {
        qualities: ['128k', '320k', 'flac'],
        priority: 4,
        timeoutMs: 4500,
        resolve: resolveHywNode
      },
      kg: {
        qualities: ['128k', '320k', 'flac'],
        priority: 2,
        timeoutMs: 4500,
        resolve: resolveHywNode
      }
    }
  }
];

module.exports = {
  providers: providers,
  resolveHywNode: resolveHywNode,
  CARD_KEY: CARD_KEY
};

  };
  __modules["providers/index"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var wy = __load("providers/wy");
var xinghai = __load("providers/xinghai");
var kuwo = __load("providers/kuwo");
var tx = __load("providers/tx");
var hyw = __load("providers/hyw");

var providers = [].concat(
  wy.providers,
  xinghai.providers,
  kuwo.providers,
  tx.providers,
  hyw.providers
);

function getPlatformQualities() {
  var result = {};
  constants.SUPPORTED_PLATFORMS.forEach(function (platform) {
    var set = {};
    providers.forEach(function (provider) {
      var spec = provider.platforms && provider.platforms[platform];
      if (!spec || !Array.isArray(spec.qualities)) return;
      spec.qualities.forEach(function (q) {
        set[q] = true;
      });
    });
    result[platform] = constants.HOST_QUALITY_ORDER.filter(function (q) {
      return set[q];
    });
  });
  return result;
}

function getDeclaredSources() {
  var qualities = getPlatformQualities();
  var sources = {};
  constants.SUPPORTED_PLATFORMS.forEach(function (platform) {
    var list = qualities[platform] || [];
    if (!list.length) return;
    sources[platform] = {
      name: constants.PLATFORM_NAMES[platform],
      type: 'music',
      actions: ['musicUrl'],
      qualitys: list
    };
  });
  return sources;
}

module.exports = {
  providers: providers,
  getPlatformQualities: getPlatformQualities,
  getDeclaredSources: getDeclaredSources
};

  };
  __modules["providers/kuwo"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var util = __load("util");

var KUWO_BR = {
  '128k': '128kmp3',
  '320k': '320kmp3'
};

function buildKuwoQuery(rid, br) {
  return 'f=web&user=0&source=kwplayerhd_ar_1.1.4.5_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' +
    encodeURIComponent(rid) + '&br=' + encodeURIComponent(br);
}

async function resolveKuwoMobile(ctx, input) {
  var rid = input.ids.rid || input.ids.songmid;
  if (!rid) throw util.makeError('缺少酷我歌曲 ID', 'business');
  var br = KUWO_BR[input.quality];
  if (!br) throw util.makeError('酷我手机直连不支持请求音质', 'business');
  var query = buildKuwoQuery(rid, br);
  var hosts = ['http://nmobi.kuwo.cn/mobi.s?' + query, 'http://mobi.kuwo.cn/mobi.s?' + query];
  var lastError = null;
  for (var i = 0; i < hosts.length; i++) {
    try {
      var resp = await ctx.request(hosts[i], {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36'
        },
        timeout: 3500
      });
      var body = util.parseJsonBody(resp, '酷我手机接口');
      if (body.code != null && Number(body.code) !== 200) {
        throw util.makeError('酷我手机接口无可用链接', 'business');
      }
      var url = util.pickUrl(body, [['data', 'url'], ['url'], ['data', 'surl']]);
      if (url) return util.ensureHttpUrl(url, '酷我手机接口');
      throw util.makeError('酷我手机接口无可用链接', 'business');
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError || util.makeError('酷我手机接口解析失败', 'network');
}

async function resolveOiapiKuwo(ctx, input) {
  var keyword = ((input.name || '') + ' ' + (input.singer || '')).replace(/\s+/g, ' ').trim();
  if (!keyword) throw util.makeError('缺少歌名，无法通过酷我搜索取链', 'business');
  var br = input.quality === 'flac' ? 1 : (input.quality === '320k' ? 5 : 7);
  var url = 'https://oiapi.net/api/Kuwo?msg=' + encodeURIComponent(keyword) + '&n=1&br=' + br;
  var resp = await ctx.request(url, {
    method: 'GET',
    headers: {
      'User-Agent': constants.USER_AGENT,
      Accept: 'application/json'
    },
    timeout: 4500
  });
  var body = util.parseJsonBody(resp, '酷我搜索接口');
  var data = (body && body.data) || body || {};
  var resultUrl = data.url || '';
  if (!resultUrl && body && typeof body.message === 'string') {
    var match = body.message.match(/音乐链接[：:]\s*(\S+)/);
    if (match) resultUrl = match[1];
  }
  if (!resultUrl) throw util.makeError('酷我搜索接口无可用链接', 'business');
  var gotSong = data.song || body.song || '';
  var gotSinger = data.singer || body.singer || '';
  if (input.name && gotSong && !util.looseMatch(input.name, gotSong)) {
    throw util.makeError('酷我搜索结果曲目信息不匹配', 'business');
  }
  if (input.singer && gotSinger && !util.looseMatch(input.singer, gotSinger)) {
    throw util.makeError('酷我搜索结果歌手信息不匹配', 'business');
  }
  return util.ensureHttpUrl(resultUrl, '酷我搜索接口');
}

var providers = [
  {
    id: 'kuwo-mobile',
    upstream: 'kuwo-mobile',
    requiresCredential: false,
    secrets: [],
    platforms: {
      kw: {
        qualities: ['128k', '320k'],
        priority: 1,
        timeoutMs: 4000,
        resolve: resolveKuwoMobile
      }
    }
  },
  {
    id: 'oiapi-kuwo',
    upstream: 'oiapi-kuwo',
    requiresCredential: false,
    secrets: [],
    platforms: {
      kw: {
        qualities: ['128k', '320k', 'flac'],
        priority: 4,
        timeoutMs: 4500,
        resolve: resolveOiapiKuwo
      }
    }
  }
];

module.exports = {
  providers: providers,
  resolveKuwoMobile: resolveKuwoMobile,
  resolveOiapiKuwo: resolveOiapiKuwo
};

  };
  __modules["providers/tx"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var util = __load("util");

var CYAPI_KEY = '1ffdf5733f5d538760e63d7e46ba17438d9f7b9dfc18c51be1109386fd74c3a1';
var YUAFENG_KEY = '3ff23523e47465224a3f48579acf41f241540ce04b6cc0b94164f37a5b6299d5';
var YUAFENG_LEVELS = {
  '128k': '标准',
  '320k': 'HQ',
  flac: 'SQ'
};
var VKEYS_LEVELS = {
  '128k': 6,
  '320k': 8,
  flac: 10
};

async function resolveCyapi(ctx, input) {
  var mid = input.ids.songmid || input.ids.strMediaMid;
  if (!mid) throw util.makeError('缺少 QQ 歌曲 mid', 'business');
  var url = 'https://cyapi.top/API/qq_music.php?apikey=' + CYAPI_KEY +
    '&type=json&mid=' + encodeURIComponent(mid);
  var resp = await ctx.request(url, {
    method: 'GET',
    headers: {
      'User-Agent': constants.USER_AGENT,
      Accept: 'application/json'
    },
    timeout: 4500
  });
  var body = util.parseJsonBody(resp, 'cyapi 接口');
  var resultUrl = util.pickUrl(body, [['url'], ['data', 'url'], ['data', 'music']]);
  if (!resultUrl) throw util.makeError('cyapi 接口无可用链接', 'business');
  return util.ensureHttpUrl(resultUrl, 'cyapi 接口');
}

async function resolveYuafeng(ctx, input) {
  var mid = input.ids.songmid || input.ids.strMediaMid;
  if (!mid) throw util.makeError('缺少 QQ 歌曲 mid', 'business');
  var level = YUAFENG_LEVELS[input.quality];
  if (!level) throw util.makeError('yuafeng 接口不支持请求音质', 'business');
  var url = 'https://api-v2.yuafeng.cn/API/qqmusic.php?type=' + encodeURIComponent(level) +
    '&mid=' + encodeURIComponent(mid) + '&apikey=' + YUAFENG_KEY;
  var resp = await ctx.request(url, {
    method: 'GET',
    headers: {
      'User-Agent': constants.USER_AGENT,
      Accept: 'application/json'
    },
    timeout: 4500
  });
  var body = util.parseJsonBody(resp, 'yuafeng 接口');
  var resultUrl = util.pickUrl(body, [['data', 'music'], ['music'], ['url'], ['data', 'url']]);
  if (!resultUrl) throw util.makeError('yuafeng 接口无可用链接', 'business');
  return util.ensureHttpUrl(resultUrl, 'yuafeng 接口');
}

async function resolveVkeys(ctx, input) {
  var mid = input.ids.songmid || input.ids.strMediaMid || input.ids.songId;
  if (!mid) throw util.makeError('缺少 QQ 歌曲 mid', 'business');
  var quality = VKEYS_LEVELS[input.quality];
  if (!quality) throw util.makeError('vkeys 接口不支持请求音质', 'business');
  var urls = [
    'https://api.vkeys.cn/v2/music/tencent/geturl?mid=' + encodeURIComponent(mid) + '&quality=' + quality,
    'https://api.vkeys.cn/music/tencent/song/link?mid=' + encodeURIComponent(mid) + '&quality=' + quality
  ];
  var lastError = null;
  for (var i = 0; i < urls.length; i++) {
    try {
      var resp = await ctx.request(urls[i], {
        method: 'GET',
        headers: {
          'User-Agent': constants.USER_AGENT,
          Accept: 'application/json'
        },
        timeout: 4500
      });
      var body = util.parseJsonBody(resp, 'vkeys 接口');
      var data = body.data;
      var resultUrl = '';
      if (data && typeof data === 'object' && typeof data.url === 'string') resultUrl = data.url;
      else if (typeof data === 'string' && /^https?:\/\//i.test(data.trim())) resultUrl = data.trim();
      else if (typeof body.url === 'string') resultUrl = body.url;
      if (resultUrl) return util.ensureHttpUrl(resultUrl, 'vkeys 接口');
      lastError = util.makeError('vkeys 接口无可用链接', 'business');
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError || util.makeError('vkeys 接口解析失败', 'network');
}

var providers = [
  {
    id: 'qq-cyapi',
    upstream: 'cyapi',
    requiresCredential: true,
    secrets: [CYAPI_KEY],
    platforms: {
      tx: {
        qualities: ['128k', '320k'],
        priority: 2,
        timeoutMs: 4500,
        resolve: resolveCyapi
      }
    }
  },
  {
    id: 'qq-yuafeng',
    upstream: 'yuafeng',
    requiresCredential: true,
    secrets: [YUAFENG_KEY],
    platforms: {
      tx: {
        qualities: ['128k', '320k', 'flac'],
        priority: 3,
        timeoutMs: 4500,
        resolve: resolveYuafeng
      }
    }
  },
  {
    id: 'qq-vkeys',
    upstream: 'vkeys',
    requiresCredential: false,
    secrets: [],
    platforms: {
      tx: {
        qualities: ['128k', '320k', 'flac'],
        priority: 1,
        timeoutMs: 5000,
        resolve: resolveVkeys
      }
    }
  }
];

module.exports = {
  providers: providers,
  resolveCyapi: resolveCyapi,
  resolveYuafeng: resolveYuafeng,
  resolveVkeys: resolveVkeys,
  CYAPI_KEY: CYAPI_KEY,
  YUAFENG_KEY: YUAFENG_KEY
};

  };
  __modules["providers/wy"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var util = __load("util");

var WY_LEVELS = {
  '128k': 'standard',
  '320k': 'exhigh',
  flac: 'lossless',
  flac24bit: 'lossless'
};

function buildWyEapi(params, ctx) {
  var path = '/api/song/enhance/player/url/v1';
  var key = 'e82ckenh8dichen8';
  var text = JSON.stringify(params);
  var digest = ctx.utils.crypto.md5('nobody' + path + 'use' + text + 'md5forencrypt');
  var raw = path + '-36cd479b6b5-' + text + '-36cd479b6b5-' + digest;
  var encrypted = ctx.utils.crypto.aesEncrypt(raw, 'aes-128-ecb', key, '');
  var hex;
  if (ctx.utils.buffer && typeof ctx.utils.buffer.bufToString === 'function') {
    hex = ctx.utils.buffer.bufToString(encrypted, 'hex');
  } else {
    hex = Array.prototype.map.call(new Uint8Array(encrypted), function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }
  return 'params=' + String(hex).toUpperCase();
}

function pickWyUrl(body) {
  if (!body) return '';
  if (Array.isArray(body.data) && body.data[0] && typeof body.data[0].url === 'string') {
    return body.data[0].url;
  }
  if (body.data && typeof body.data.url === 'string') return body.data.url;
  if (typeof body.url === 'string') return body.url;
  return '';
}

function findWyCode(body) {
  if (!body) return 0;
  if (Array.isArray(body.data) && body.data[0] && body.data[0].code != null) return Number(body.data[0].code);
  if (body.code != null) return Number(body.code);
  return 0;
}

var providers = [
  {
    id: 'wy-official-eapi',
    upstream: 'netease-official',
    requiresCredential: false,
    secrets: [],
    platforms: {
      wy: {
        qualities: ['128k', '320k'],
        priority: 1,
        timeoutMs: 4000,
        resolve: async function (ctx, input) {
          var id = input.ids.songmid;
          if (!id) throw util.makeError('缺少网易云歌曲 ID', 'business');
          var payload = {
            ids: '[' + String(id) + ']',
            level: WY_LEVELS[input.quality] || 'standard',
            encodeType: 'flac'
          };
          var form = buildWyEapi(payload, ctx);
          var resp = await ctx.request('https://interface3.music.163.com/eapi/song/enhance/player/url/v1', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
              Referer: 'https://music.163.com/',
              Cookie: 'os=pc; appver=2.10.2.200154; osver=; deviceId=pyncm!'
            },
            body: form,
            timeout: 4000
          });
          var body = util.parseJsonBody(resp, '网易云接口');
          var url = pickWyUrl(body);
          if (url) return util.ensureHttpUrl(url, '网易云接口');
          var code = findWyCode(body);
          if (code === 403 || code === 429) throw util.makeError('网易云接口限流或拒绝访问', 'limited');
          throw util.makeError('网易云接口无可用链接', 'business');
        }
      }
    }
  },
  {
    id: 'wy-qjqq',
    upstream: 'qjqq',
    requiresCredential: false,
    secrets: [],
    platforms: {
      wy: {
        qualities: ['128k', '320k'],
        priority: 3,
        timeoutMs: 4000,
        resolve: async function (ctx, input) {
          var id = input.ids.songmid;
          if (!id) throw util.makeError('缺少网易云歌曲 ID', 'business');
          var resp = await ctx.request('https://metings.qjqq.cn/Song_V1', {
            method: 'POST',
            headers: {
              'User-Agent': constants.USER_AGENT,
              Accept: 'application/json'
            },
            form: {
              url: id,
              level: WY_LEVELS[input.quality] || 'standard',
              type: 'json'
            },
            timeout: 4000
          });
          var body = util.parseJsonBody(resp, 'qjqq 接口');
          if (body.code != null && [401, 403, 429].indexOf(Number(body.code)) >= 0) {
            throw util.makeError('qjqq 接口限流或拒绝访问', 'limited');
          }
          var url = util.pickUrl(body, [['data', 'url'], ['url']]);
          if (url) return util.ensureHttpUrl(url, 'qjqq 接口');
          throw util.makeError('qjqq 接口无可用链接', 'business');
        }
      }
    }
  }
];

module.exports = {
  providers: providers,
  buildWyEapi: buildWyEapi
};

  };
  __modules["providers/xinghai"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var util = __load("util");

var HOSTS = ['https://yy.kxwa.top/lx/api/', 'https://yy.zddyr.top/lx/api/'];
var deviceId = '';
var tokenCache = {};

function getDeviceId() {
  if (!deviceId) {
    deviceId = 'lx-agg-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }
  return deviceId;
}

async function fetchToken(ctx, base) {
  var now = Date.now();
  if (tokenCache[base] && tokenCache[base].expiresAt > now) return tokenCache[base].token;
  if (!ctx.utils || !ctx.utils.buffer) return '';
  var resp = await ctx.request(base + 'token.php?device_id=' + encodeURIComponent(getDeviceId()), {
    method: 'GET',
    headers: {
      'User-Agent': 'lx-music',
      'X-Client': 'LX-Music-Mobile'
    },
    timeout: 3000
  });
  var body = util.parseJsonBody(resp, '星海令牌接口');
  var token = body && body.data && typeof body.data.token === 'string' ? body.data.token : '';
  if (token) {
    var expires = Number(body.data.expires_in) > 0 ? Number(body.data.expires_in) : 240;
    tokenCache[base] = {
      token: token,
      expiresAt: now + Math.max(60, expires - 30) * 1000
    };
  }
  return token;
}

function buildQuery(params) {
  return Object.keys(params).map(function (key) {
    return encodeURIComponent(key) + '=' + encodeURIComponent(params[key] == null ? '' : String(params[key]));
  }).join('&');
}

async function requestHost(ctx, base, params, useToken) {
  var headers = {
    'User-Agent': constants.USER_AGENT,
    Accept: 'application/json'
  };
  if (useToken) {
    var token = await fetchToken(ctx, base);
    if (!token) throw util.makeError('星海接口令牌获取失败', 'limited');
    headers['X-Token'] = token;
    headers['X-Client'] = 'LX-Music-Mobile';
  }
  var resp = await ctx.request(base + '?' + buildQuery(params), {
    method: 'GET',
    headers: headers,
    timeout: 5000
  });
  var body = util.parseJsonBody(resp, '星海接口');
  var code = Number(body.code);
  if (code !== 200) {
    if (code === 401 || code === 403 || body.auth) {
      throw util.makeError('星海接口需要刷新令牌', 'limited');
    }
    throw util.makeError('星海接口无可用链接', 'business');
  }
  var url = body.url || (body.data && body.data.url) || '';
  if (url) return util.ensureHttpUrl(url, '星海接口');
  if (body.auth && (body.auth.tk_mismatch || body.auth.device_id === 'untrusted-token' || body.auth.tk_error)) {
    throw util.makeError('星海接口需要刷新令牌', 'limited');
  }
  throw util.makeError('星海接口未返回播放链接', 'business');
}

function rewriteMiguUrl(rawUrl, quality) {
  if (quality === '128k') return rawUrl;
  if (quality !== '320k') throw util.makeError('咪咕接口不支持请求音质', 'business');
  var rewritten = String(rawUrl).replace('MP3_128_16', 'MP3_320_16');
  if (rewritten === rawUrl) throw util.makeError('咪咕链接未命中音质路径', 'business');
  return rewritten;
}

async function resolveXinghai(ctx, input) {
  var ids = input.ids;
  var platform = input.source;
  var quality = input.quality;
  var params;
  if (platform === 'wy') {
    if (!ids.songmid) throw util.makeError('缺少网易云歌曲 ID', 'business');
    params = { source: 'netease', songmid: ids.songmid, quality: quality };
  } else if (platform === 'kw') {
    if (!(ids.songmid || ids.rid)) throw util.makeError('缺少酷我歌曲 ID', 'business');
    params = {
      source: 'kw',
      name: input.name || '',
      singer: input.singer || '',
      songmid: ids.songmid || ids.rid,
      interval: input.interval || '',
      albumName: input.albumName || '',
      quality: quality
    };
  } else if (platform === 'kg') {
    var hash = ids.hash || ids.songmid;
    if (!hash) throw util.makeError('缺少酷狗歌曲 hash', 'business');
    var qualityHash = (ids.qualityHashes && ids.qualityHashes[quality]) || hash;
    params = {
      source: 'kg',
      quality: quality,
      songmid: ids.songmid || ids.hash,
      albumId: ids.albumId || '',
      mainHash: hash,
      hash: qualityHash
    };
  } else if (platform === 'mg') {
    var rid = ids.songmid || ids.copyrightId;
    if (!rid) throw util.makeError('缺少咪咕歌曲 ID', 'business');
    params = { source: 'migu', songmid: rid, quality: quality };
  } else {
    throw util.makeError('星海接口不支持该平台', 'business');
  }
  function finalize(url) {
    return platform === 'mg' ? rewriteMiguUrl(url, quality) : url;
  }
  var lastError = null;
  for (var i = 0; i < HOSTS.length; i++) {
    var base = HOSTS[i];
    try {
      return finalize(await requestHost(ctx, base, params, false));
    } catch (e1) {
      lastError = e1;
      if (e1 && e1.kind === 'limited') {
        try {
          return finalize(await requestHost(ctx, base, params, true));
        } catch (e2) {
          lastError = e2;
        }
      }
    }
  }
  throw lastError || util.makeError('星海接口解析失败', 'network');
}

var platforms = {};
['wy', 'kw', 'kg', 'mg'].forEach(function (platform) {
  platforms[platform] = {
    qualities: platform === 'mg' ? ['128k', '320k'] : ['128k', '320k', 'flac'],
    priority: platform === 'wy' || platform === 'kw' ? 2 : 1,
    timeoutMs: 5000,
    resolve: resolveXinghai
  };
});

var providers = [
  {
    id: 'xinghai-api',
    upstream: 'xinghai-api',
    requiresCredential: false,
    secrets: [],
    platforms: platforms
  }
];

module.exports = {
  providers: providers,
  resolveXinghai: resolveXinghai
};

  };
  __modules["scheduler"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var http = __load("http");
var util = __load("util");
var validate = __load("validate");

function providerSupports(provider, source, quality) {
  if (!provider || !provider.platforms) return false;
  var spec = provider.platforms[source];
  if (!spec) return false;
  return Array.isArray(spec.qualities) && spec.qualities.indexOf(quality) >= 0;
}

function createScheduler(options) {
  var opts = options || {};
  var providers = opts.providers || [];
  var lx = opts.lx;
  var config = Object.assign({}, constants.DEFAULTS, opts.config || {});
  if (!lx || typeof lx.request !== 'function') throw new Error('缺少 LX request 接口');
  var lxRequestBody = lx.request;
  function rawRequest(url, requestOptions, callback) {
    return lxRequestBody.call(lx, url, requestOptions, callback);
  }
  var validator = validate.createValidator(rawRequest, config);
  var health = {};
  var cache = new Map();
  var pending = new Map();
  var secretList = [];
  providers.forEach(function (p) {
    if (Array.isArray(p.secrets)) secretList = secretList.concat(p.secrets);
  });

  function healthState(id) {
    if (!health[id]) health[id] = { failures: 0, cooldownUntil: 0 };
    return health[id];
  }

  function noteSuccess(id) {
    health[id] = { failures: 0, cooldownUntil: 0 };
  }

  function noteFailure(id, err) {
    var kind = err && err.kind;
    if (!kind || kind === 'business') return;
    var state = healthState(id);
    state.failures += 1;
    if (kind === 'limited' || state.failures >= config.healthFailThreshold) {
      state.cooldownUntil = Date.now() + config.cooldownMs;
      state.failures = 0;
    }
  }

  function candidatesFor(source, quality) {
    var all = [];
    providers.forEach(function (provider, order) {
      if (!providerSupports(provider, source, quality)) return;
      var spec = provider.platforms[source];
      var priority = typeof spec.priority === 'number' ? spec.priority : 100;
      all.push({ provider: provider, spec: spec, priority: priority, order: order });
    });
    all.sort(function (a, b) {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.order - b.order;
    });
    var now = Date.now();
    var available = all.filter(function (item) {
      return healthState(item.provider.id).cooldownUntil <= now;
    });
    return { all: all, available: available };
  }

  function makeAttemptContext(provider, spec, abortSink) {
    var timeoutMs = typeof spec.timeoutMs === 'number' && spec.timeoutMs > 0
      ? Math.min(spec.timeoutMs, config.providerTimeoutMs)
      : config.providerTimeoutMs;
    var deadline = Date.now() + timeoutMs;
    var aborted = false;
    var ctx = {
      timeoutMs: timeoutMs,
      utils: lx.utils,
      abort: function () {
        if (aborted) return;
        aborted = true;
        (abortSink || []).forEach(function (abort) {
          if (typeof abort === 'function') {
            try { abort(); } catch (e) {}
          }
        });
        abortSink.length = 0;
      },
      request: function (url, requestOptions) {
        if (aborted) return Promise.reject(util.makeError('请求已取消', 'cancel'));
        var remain = deadline - Date.now();
        if (remain <= 0) return Promise.reject(util.makeError('请求超时', 'timeout'));
        var opts2 = Object.assign({}, requestOptions || {});
        var wanted = Number(opts2.timeout) > 0 ? Number(opts2.timeout) : remain;
        opts2.timeout = Math.max(50, Math.min(wanted, remain));
        opts2.headers = Object.assign({ 'User-Agent': constants.USER_AGENT }, opts2.headers || {});
        return http.requestFollow(rawRequest, url, opts2, 3, abortSink).then(http.assertResponseOk);
      }
    };
    return { ctx: ctx, timeoutMs: timeoutMs };
  }

  async function attemptProvider(candidate, input, quality) {
    var abortSink = [];
    var built = makeAttemptContext(candidate.provider, candidate.spec, abortSink);
    var timer = null;
    try {
      var work = Promise.resolve().then(function () {
        return candidate.spec.resolve(built.ctx, input);
      });
      var timeoutPromise = new Promise(function (_, reject) {
        timer = setTimeout(function () {
          reject(util.makeError('线路解析超时', 'timeout'));
          built.ctx.abort();
        }, built.timeoutMs);
      });
      var rawUrl = await Promise.race([work, timeoutPromise]);
      clearTimeout(timer);
      timer = null;
      var checkedUrl = util.ensureHttpUrl(rawUrl, candidate.provider.id);
      var validation = await validator.validateUrl(checkedUrl, input, quality, abortSink);
      if (!validation.ok) {
        throw util.makeError(validation.error || '链接校验失败', validation.kind || 'media');
      }
      return validation.url;
    } finally {
      if (timer) clearTimeout(timer);
      built.ctx.abort();
    }
  }

  function cacheSet(key, url) {
    cache.delete(key);
    cache.set(key, { url: url, at: Date.now() });
    while (cache.size > config.cacheMaxEntries) {
      var firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
  }

  async function resolveUncached(source, quality, ids, rawMusicInfo) {
    var byQuality = candidatesFor(source, quality);
    if (!byQuality.all.length) {
      throw util.makeError('当前音质没有可用线路', 'business');
    }
    if (!byQuality.available.length) {
      throw util.makeError('所有可用线路均在冷却中，请稍后再试', 'limited');
    }
    var candidates = byQuality.available;
    var input = {
      source: source,
      quality: quality,
      ids: ids,
      name: ids.name,
      singer: ids.singer,
      interval: ids.interval,
      albumName: ids.albumName,
      musicInfo: rawMusicInfo
    };
    var errors = [];
    var nextIndex = 0;
    var active = 0;
    var finished = false;
    var hedgeTimer = null;
    var totalTimer = null;

    return new Promise(function (resolve, reject) {
      function finish(err, url) {
        if (finished) return;
        finished = true;
        clearTimeout(totalTimer);
        if (hedgeTimer) clearTimeout(hedgeTimer);
        if (err) reject(err);
        else resolve(url);
      }

      function allFailed() {
        var summary = errors.map(function (item) {
          return item.id + ': ' + item.message;
        }).join('；');
        finish(util.makeError('未找到可播放链接：' + util.redactText(summary, secretList), 'business'));
      }

      function maybeDone() {
        if (finished) return;
        if (active === 0 && nextIndex >= candidates.length) allFailed();
      }

      function launchOne() {
        if (finished) return false;
        if (active >= config.maxConcurrentProviders) return false;
        if (nextIndex >= candidates.length) return false;
        var candidate = candidates[nextIndex++];
        active += 1;
        attemptProvider(candidate, input, quality).then(function (url) {
          if (finished) return;
          active -= 1;
          noteSuccess(candidate.provider.id);
          finish(null, url);
        }, function (err) {
          if (finished) return;
          active -= 1;
          noteFailure(candidate.provider.id, err);
          errors.push({
            id: candidate.provider.id,
            message: util.redactText((err && err.message) || '解析失败', secretList)
          });
          if (nextIndex < candidates.length && active < config.maxConcurrentProviders) {
            launchOne();
          }
          scheduleHedge();
          maybeDone();
        });
        return true;
      }

      function scheduleHedge() {
        if (finished) return;
        if (hedgeTimer) clearTimeout(hedgeTimer);
        hedgeTimer = null;
        if (nextIndex < candidates.length && active < config.maxConcurrentProviders) {
          hedgeTimer = setTimeout(function () {
            hedgeTimer = null;
            if (finished) return;
            launchOne();
            scheduleHedge();
          }, config.hedgeDelayMs);
        }
      }

      totalTimer = setTimeout(function () {
        finish(util.makeError('解析超时，请稍后重试', 'timeout'));
      }, config.totalTimeoutMs);

      if (!launchOne()) return maybeDone();
      scheduleHedge();
    });
  }

  async function resolve(source, quality, musicInfo) {
    var src = String(source || '').toLowerCase();
    if (constants.SUPPORTED_PLATFORMS.indexOf(src) < 0) {
      throw util.makeError('不支持的平台', 'business');
    }
    var q = util.normalizeQuality(quality);
    var ids = util.normalizeMusicInfo(src, musicInfo);
    var songKey = util.primarySongKey(ids);
    if (!songKey) throw util.makeError('歌曲缺少平台标识', 'business');
    var key = src + '|' + songKey + '|' + q;
    if (pending.has(key)) return pending.get(key);

    var work = (async function () {
      var cached = cache.get(key);
      if (cached && Date.now() - cached.at <= config.cacheTtlMs) {
        var cachedCheck = await validator.validateUrl(cached.url, ids, q);
        if (cachedCheck.ok) return cachedCheck.url;
        cache.delete(key);
      } else if (cached) {
        cache.delete(key);
      }
      var url = await resolveUncached(src, q, ids, musicInfo);
      cacheSet(key, url);
      return url;
    })();

    pending.set(key, work);
    try {
      return await work;
    } finally {
      pending.delete(key);
    }
  }

  function getHealthSnapshot() {
    var snapshot = {};
    Object.keys(health).forEach(function (id) {
      snapshot[id] = {
        failures: health[id].failures,
        cooldownUntil: health[id].cooldownUntil
      };
    });
    return snapshot;
  }

  return {
    resolve: resolve,
    getHealthSnapshot: getHealthSnapshot,
    _clearCaches: function () {
      cache.clear();
      pending.clear();
      health = {};
    }
  };
}

module.exports = {
  createScheduler: createScheduler,
  providerSupports: providerSupports
};

  };
  __modules["util"] = function (module, exports) {
'use strict';

function makeError(message, kind) {
  var err = new Error(message);
  err.kind = kind || 'network';
  return err;
}

function isObject(value) {
  return value !== null && typeof value === 'object';
}

function firstText(info, fields) {
  var i, value;
  for (i = 0; i < fields.length; i++) {
    value = info[fields[i]];
    if ((typeof value === 'string' || typeof value === 'number') && String(value).trim()) {
      return String(value).trim();
    }
    if (isObject(info.meta)) {
      value = info.meta[fields[i]];
      if ((typeof value === 'string' || typeof value === 'number') && String(value).trim()) {
        return String(value).trim();
      }
    }
  }
  return '';
}

function stripSourcePrefix(value, source) {
  var s = String(value || '').trim();
  if (s.toLowerCase().indexOf(source + '_') === 0) s = s.slice(source.length + 1);
  return s;
}

function normalizeQuality(raw) {
  var q = String(raw || '128k').toLowerCase();
  if (q === '128' || q === 'standard') return '128k';
  if (q === '320') return '320k';
  if (q === 'lossless') return 'flac';
  return q;
}

function parseDuration(info) {
  var raw = info && (info.interval || info.duration || info.DURATION);
  if (typeof raw === 'number' && isFinite(raw) && raw > 0) {
    return raw > 10000 ? raw / 1000 : raw;
  }
  if (typeof raw === 'string') {
    var s = raw.trim();
    if (!s) return 0;
    if (s.indexOf(':') >= 0) {
      var parts = s.split(':');
      var seconds = 0;
      for (var i = 0; i < parts.length; i++) seconds = seconds * 60 + (Number(parts[i]) || 0);
      return seconds;
    }
    var n = Number(s);
    if (n > 0) return n > 10000 ? n / 1000 : n;
  }
  return 0;
}

function normalizeMusicInfo(source, musicInfo) {
  var info = isObject(musicInfo) ? musicInfo : {};
  var meta = isObject(info.meta) ? info.meta : {};
  var qualityHashes = {};
  var rawTypes = info._types || meta._qualitys || {};
  if (isObject(rawTypes)) {
    Object.keys(rawTypes).forEach(function (q) {
      var entry = rawTypes[q];
      if (isObject(entry) && entry.hash) qualityHashes[q] = String(entry.hash);
    });
  }
  var songmid = firstText(info, ['songmid', 'songId', 'songid', 'mid', 'id']);
  var ids = {
    source: source,
    name: info.name || info.songName || meta.name || '',
    singer: info.singer || info.artist || meta.singer || '',
    interval: info.interval || info.duration || meta.interval || '',
    albumName: info.albumName || info.album || meta.albumName || meta.album || '',
    albumId: firstText(info, ['albumId', 'albumid', 'album_id']),
    songmid: stripSourcePrefix(songmid, source),
    strMediaMid: stripSourcePrefix(firstText(info, ['strMediaMid', 'mediaMid', 'mediaId']), source),
    songId: firstText(info, ['songId', 'songid']),
    hash: firstText(info, ['hash']),
    rid: stripSourcePrefix(firstText(info, ['rid', 'songmid', 'id']), source).replace(/^MUSIC_/i, ''),
    copyrightId: firstText(info, ['copyrightId', 'copyrightid']),
    qualityHashes: qualityHashes
  };
  if (source === 'wy' && !ids.songmid) ids.songmid = stripSourcePrefix(firstText(info, ['id']), source);
  if (source === 'kw' && !ids.rid) ids.rid = stripSourcePrefix(firstText(info, ['songmid', 'id']), source).replace(/^MUSIC_/i, '');
  if (source === 'kg' && !ids.hash) ids.hash = firstText(info, ['songmid', 'id']);
  if (source === 'mg' && !ids.copyrightId) ids.copyrightId = firstText(info, ['songmid', 'id']);
  return ids;
}

function primarySongKey(ids) {
  if (!ids) return '';
  if (ids.source === 'kg') return ids.hash || ids.songmid || '';
  if (ids.source === 'mg') return ids.copyrightId || ids.songmid || '';
  if (ids.source === 'kw') return ids.rid || ids.songmid || '';
  if (ids.source === 'tx') return ids.songmid || ids.strMediaMid || ids.songId || '';
  return ids.songmid || '';
}

function getHeader(headers, name) {
  if (!isObject(headers)) return '';
  var target = String(name || '').toLowerCase();
  var keys = Object.keys(headers);
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].toLowerCase() === target) {
      var value = headers[keys[i]];
      return Array.isArray(value) ? value.join(', ') : String(value == null ? '' : value);
    }
  }
  return '';
}

function parseUrl(url) {
  try {
    return new URL(url);
  } catch (e) {
    return null;
  }
}

function resolveUrl(location, base) {
  if (!location) return '';
  try {
    return new URL(location, base).href;
  } catch (e) {
    return '';
  }
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&nbsp;/gi, '')
    .replace(/[\s\u3000`'"“”‘’·.,，。!！?？、/\\|_\-—–()（）\[\]【】]/g, '');
}

function sharedChars(a, b) {
  var na = normalizeText(a);
  var nb = normalizeText(b);
  if (!na || !nb) return 0;
  if (na.indexOf(nb) >= 0 || nb.indexOf(na) >= 0) return Math.min(na.length, nb.length);
  var set = {};
  var i;
  for (i = 0; i < nb.length; i++) set[nb.charAt(i)] = true;
  var common = 0;
  var seen = {};
  for (i = 0; i < na.length; i++) {
    var ch = na.charAt(i);
    if (!seen[ch] && set[ch]) {
      common++;
      seen[ch] = true;
    }
  }
  return common;
}

function looseMatch(want, got) {
  if (!want || !got) return true;
  var normWant = normalizeText(want);
  var normGot = normalizeText(got);
  if (!normWant || !normGot) return true;
  if (normWant.indexOf(normGot) >= 0 || normGot.indexOf(normWant) >= 0) return true;
  return sharedChars(want, got) > 0;
}

function redactText(text, secrets) {
  var out = String(text || '');
  var i;
  for (i = 0; i < (secrets || []).length; i++) {
    var secret = secrets[i];
    if (secret && String(secret).length >= 6) {
      out = out.split(String(secret)).join('***');
    }
  }
  out = out.replace(/https?:\/\/[^\s"'<>]+/g, function (u) {
    var parsed = parseUrl(u);
    if (!parsed) return '***';
    return parsed.origin + parsed.pathname + (parsed.search ? '?***' : '');
  });
  out = out.replace(/[A-Za-z0-9_\-]{24,}/g, '***');
  if (out.length > 300) out = out.slice(0, 300) + '...';
  return out;
}

function ensureHttpUrl(url, label) {
  if (typeof url !== 'string') throw makeError((label || '接口') + '未返回链接', 'business');
  var u = url.trim();
  if (!/^https?:\/\//i.test(u)) throw makeError((label || '接口') + '返回的链接无效', 'business');
  return u;
}

function parseJsonBody(resp, label) {
  var body = resp && resp.body;
  if (typeof body === 'string') {
    var text = body.trim();
    if (!text) throw makeError((label || '接口') + '返回空响应', 'business');
    try {
      body = JSON.parse(text);
    } catch (e) {
      throw makeError((label || '接口') + '返回的数据格式异常', 'business');
    }
  }
  if (!isObject(body) && !Array.isArray(body)) {
    throw makeError((label || '接口') + '返回的数据格式异常', 'business');
  }
  return body;
}

function pickUrl(body, paths) {
  function walk(obj, parts) {
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return '';
      cur = cur[parts[i]];
    }
    if (Array.isArray(cur)) cur = cur[0];
    if (typeof cur === 'string' && /^https?:\/\//i.test(cur.trim())) return cur.trim();
    if (typeof cur === 'string' && cur.trim().indexOf('//') === 0) return 'https:' + cur.trim();
    return '';
  }
  for (var i = 0; i < paths.length; i++) {
    var value = walk(body, paths[i]);
    if (value) return value;
  }
  return '';
}

module.exports = {
  makeError: makeError,
  firstText: firstText,
  stripSourcePrefix: stripSourcePrefix,
  normalizeQuality: normalizeQuality,
  parseDuration: parseDuration,
  normalizeMusicInfo: normalizeMusicInfo,
  primarySongKey: primarySongKey,
  getHeader: getHeader,
  parseUrl: parseUrl,
  resolveUrl: resolveUrl,
  normalizeText: normalizeText,
  sharedChars: sharedChars,
  looseMatch: looseMatch,
  redactText: redactText,
  ensureHttpUrl: ensureHttpUrl,
  parseJsonBody: parseJsonBody,
  pickUrl: pickUrl
};

  };
  __modules["validate"] = function (module, exports) {
'use strict';

var constants = __load("constants");
var http = __load("http");
var util = __load("util");

function isAudioContentType(value) {
  var ct = String(value || '').toLowerCase();
  if (!ct) return false;
  if (/html|json|xml|text\//.test(ct)) return false;
  return /^(audio\/|application\/ogg|application\/octet-stream|binary\/octet-stream|video\/)/.test(ct);
}

function totalBytesFrom(headers, statusCode) {
  var range = util.getHeader(headers, 'content-range');
  if (range) {
    var m = /bytes\s+[^/]+\/(\d+)/i.exec(range);
    if (m) return Number(m[1]) || 0;
  }
  if (statusCode === 200 || statusCode === 206) {
    var len = Number(util.getHeader(headers, 'content-length')) || 0;
    if (len > 0) return len;
  }
  return 0;
}

function bodyLooksLikeHtml(resp) {
  var sample = '';
  if (typeof resp.raw === 'string') sample = resp.raw.slice(0, 128);
  else if (typeof resp.body === 'string') sample = resp.body.slice(0, 128);
  return /^\s*(<!doctype|<html|<head|<\?xml|<script)/i.test(sample);
}

function createValidator(lxRequest, config) {
  var cfg = Object.assign({}, constants.DEFAULTS, config || {});

  async function validateUrl(url, info, quality, abortSink) {
    var originalUrl = String(url || '').trim();
    var result = {
      ok: false,
      kind: 'media',
      error: '',
      url: '',
      finalUrl: '',
      statusCode: 0,
      contentType: '',
      totalBytes: 0,
      bitrateKbps: 0,
      method: ''
    };
    if (!/^https?:\/\//i.test(originalUrl) || originalUrl.length > 2048) {
      result.error = '播放链接格式无效';
      return result;
    }
    var duration = util.parseDuration(info || {});
    var minKbps = constants.QUALITY_MIN_KBPS[quality] || constants.QUALITY_MIN_KBPS['128k'];
    var headersBase = { 'User-Agent': constants.USER_AGENT };
    try {
      var headResp = null;
      var rangeResp = null;
      var method = 'HEAD';
      try {
        headResp = await http.requestFollow(lxRequest, originalUrl, {
          method: 'HEAD',
          headers: headersBase,
          timeout: cfg.validateHeadTimeoutMs
        }, 3, abortSink);
      } catch (e) {
        if (e && e.kind === 'timeout') throw e;
        headResp = null;
      }
      var headStatus = headResp ? headResp.statusCode : 0;
      var headType = headResp ? util.getHeader(headResp.headers, 'content-type') : '';
      var headUsable = !!(headResp && (headStatus === 200 || headStatus === 206) && isAudioContentType(headType));
      if (headUsable && headResp.bytes > 0 && !bodyLooksLikeHtml(headResp)) {
        // HEAD 不应有 body，若内容疑似 HTML 则继续走 Range GET 复核
        headUsable = false;
      }
      if (!headUsable) {
        var retryOnStatus = headStatus === 0 || headStatus === 400 || headStatus === 403 || headStatus === 405 || headStatus === 501;
        if (!retryOnStatus && headResp) {
          throw util.makeError('音频链接不可用（状态 ' + headStatus + '）', 'media');
        }
        method = 'GET-Range';
        rangeResp = await http.requestFollow(lxRequest, originalUrl, {
          method: 'GET',
          headers: Object.assign({ Range: 'bytes=0-2047' }, headersBase),
          timeout: cfg.validateRangeTimeoutMs
        }, 3, abortSink);
        if (!(rangeResp.statusCode === 200 || rangeResp.statusCode === 206)) {
          throw util.makeError('音频链接不可用（状态 ' + rangeResp.statusCode + '）', 'media');
        }
        var rangeType = util.getHeader(rangeResp.headers, 'content-type');
        if (!isAudioContentType(rangeType)) {
          throw util.makeError('返回的不是音频内容', 'media');
        }
        if (bodyLooksLikeHtml(rangeResp)) {
          throw util.makeError('返回的是网页内容', 'media');
        }
        var rangeBytes = typeof rangeResp.bytes === 'number' && rangeResp.bytes > 0
          ? rangeResp.bytes
          : (typeof rangeResp.raw === 'string' ? rangeResp.raw.length : 0);
        if (rangeBytes <= 0) {
          throw util.makeError('音频响应为空', 'media');
        }
        var totalRange = totalBytesFrom(rangeResp.headers, rangeResp.statusCode);
        var bitrateRange = duration > 0 && totalRange > 0 ? (totalRange * 8) / duration / 1000 : 0;
        if (duration > 0 && totalRange > 0 && bitrateRange < minKbps) {
          throw util.makeError('音频时长或码率明显低于请求音质', 'media');
        }
        if (totalRange > 0 && totalRange < 64 * 1024 && duration > 15) {
          throw util.makeError('音频文件过短，疑似试听片段', 'media');
        }
        result.ok = true;
        result.kind = '';
        result.method = method;
        result.statusCode = rangeResp.statusCode;
        result.contentType = rangeType;
        result.totalBytes = totalRange;
        result.bitrateKbps = bitrateRange;
        result.finalUrl = rangeResp.url || originalUrl;
        result.url = result.finalUrl.length <= 2048 ? result.finalUrl : originalUrl;
        return result;
      }
      var totalBytes = totalBytesFrom(headResp.headers, headStatus);
      var bitrate = duration > 0 && totalBytes > 0 ? (totalBytes * 8) / duration / 1000 : 0;
      if (duration > 0 && totalBytes > 0 && bitrate < minKbps) {
        throw util.makeError('音频时长或码率明显低于请求音质', 'media');
      }
      if (totalBytes > 0 && totalBytes < 64 * 1024 && duration > 15) {
        throw util.makeError('音频文件过短，疑似试听片段', 'media');
      }
      result.ok = true;
      result.kind = '';
      result.method = 'HEAD';
      result.statusCode = headStatus;
      result.contentType = headType;
      result.totalBytes = totalBytes;
      result.bitrateKbps = bitrate;
      result.finalUrl = headResp.url || originalUrl;
      result.url = result.finalUrl.length <= 2048 ? result.finalUrl : originalUrl;
      return result;
    } catch (e) {
      result.ok = false;
      result.kind = (e && e.kind) || 'media';
      result.error = util.redactText((e && e.message) || '链接校验失败', []);
      return result;
    }
  }

  return { validateUrl: validateUrl };
}

module.exports = {
  createValidator: createValidator,
  isAudioContentType: isAudioContentType,
  totalBytesFrom: totalBytesFrom,
  bodyLooksLikeHtml: bodyLooksLikeHtml
};

  };
  __load('entry');
})();

      }).call(sb, lx, sb, sb, sb, sb, sb.console);
    } catch (e) { st.handler = null; }
  })();

  // 在成员自报 sources 中解析 标准平台+标准音质 -> 成员原始 key/音质名；找不到则按标准名直传兜底
  function resolveRaw(st, p, stdQ) {
    var ss = st.sources;
    var fallback = null;
    if (ss) {
      for (var k in ss) {
        if (canonP(k) !== p || !ss[k] || !ss[k].qualitys) continue;
        var qs = ss[k].qualitys;
        for (var i = 0; i < qs.length; i++) {
          var raw = qs[i];
          if (raw === stdQ) return { key: k, raw: raw };
          var cq = canonQ(raw);
          if (cq === stdQ) return { key: k, raw: raw };
          if (cq && QRANK[cq] <= QRANK[stdQ] && (!fallback || QRANK[canonQ(fallback.raw) || '128k'] < QRANK[cq])) {
            fallback = { key: k, raw: raw };
          }
        }
      }
    }
    return fallback || { key: p, raw: stdQ };
  }

  // 对外只声明实测通过且成功注册的平台；音质从 128k 连续到该平台实测最高档，不虚标
  function buildSources() {
    var maxRank = {};
    for (var i = 0; i < states.length; i++) {
      var st = states[i];
      if (!st.handler) continue;
      for (var p in st.m.caps) {
        if (maxRank[p] == null || st.m.caps[p] > maxRank[p]) maxRank[p] = st.m.caps[p];
      }
    }
    var out = {};
    for (var plat in maxRank) {
      var qs = [];
      for (var r = 1; r <= maxRank[plat]; r++) qs.push(QORDER[r - 1]);
      out[plat] = { name: PNAME[plat] || plat, type: 'music', actions: ['musicUrl'], qualitys: qs };
    }
    return out;
  }
  var sources = buildSources();

  function invoke(st, p, stdQ, musicInfo) {
    var hit = resolveRaw(st, p, stdQ);
    var ret;
    try {
      ret = st.handler({ source: hit.key, action: 'musicUrl', info: { type: hit.raw, musicInfo: musicInfo } });
    } catch (e) { return Promise.reject(e); }
    return Promise.resolve(ret).then(function (v) {
      if (v && typeof v === 'object') v = v.url || v.playUrl || v.data;
      if (typeof v === 'string' && URL_RE.test(v)) return v;
      return Promise.reject(new Error('bad url'));
    });
  }

  // 单源内音质逐级降级：高档音质可能因 Key 权限/版权临时失效而低档仍可用，
  // 从期望档（不超过该源实测档）向下重试，确保能拿到可播放地址
  function invokeCascade(st, p, startRank, musicInfo) {
    var rank = startRank;
    function step() {
      if (rank < 1) return Promise.reject(new Error('quality exhausted'));
      return invoke(st, p, QORDER[rank - 1], musicInfo).catch(function (e) {
        rank--;
        return step();
      });
    }
    return step();
  }

  // 竞速：最强源立即发起，1.5s 未决依次放行；任一成功即采用，全部落定失败才判负
  LX.on(E.request, function (req) {
    return new Promise(function (resolve, reject) {
      if (!req || !req.info || req.action !== 'musicUrl') return reject(new Error('unsupported action'));
      var p = req.source;
      var pool = states.filter(function (st) { return !!st.handler && !!st.m.caps[p]; })
        .sort(function (a, b) { return (b.m.s || 0) - (a.m.s || 0); });
      if (!pool.length) return reject(new Error('source unavailable'));
      var wantRank = QRANK[req.info.type] || 4;
      var done = false, launched = 0, failures = 0;
      var timers = [];
      function clearTimers() { for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]); timers = []; }
      function failAll() { if (done) return; done = true; clearTimers(); reject(new Error('all sources failed')); }
      function launch() {
        if (done || launched >= pool.length) return;
        var st = pool[launched++];
        var rank = Math.min(wantRank, st.m.caps[p]);
        invokeCascade(st, p, rank, req.info.musicInfo).then(function (url) {
          if (done) return;
          done = true; clearTimers(); resolve(url);
        }, function () {
          failures++;
          if (done) return;
          if (launched < pool.length) launch();
          else if (failures >= pool.length) failAll();
        });
      }
      launch();
      // 阶梯放行：每 1.5s 多放一个源，数量按候选池动态生成
      for (var i = 1; i < pool.length; i++) timers.push(setTimeout(launch, i * 1500));
    });
  });

  // 成员的 on(request) 均为同步注册，执行完毕即可上报；用 setTimeout(0) 兼容要求异步初始化的宿主
  setTimeout(function () {
    try { LX.send(E.inited, { status: true, openDevTools: false, sources: sources }); } catch (e) {}
  }, 0);

  // ==================== 云更新（构建期注入） ====================
  var CLOUD_CHANNELS = ["https://raw.githubusercontent.com/moxi5445/lx-music-cloud/main/","https://cdn.jsdelivr.net/gh/moxi5445/lx-music-cloud@main/","https://fastly.jsdelivr.net/gh/moxi5445/lx-music-cloud@main/","https://gh-proxy.com/https://raw.githubusercontent.com/moxi5445/lx-music-cloud/main/","https://ghproxy.net/https://raw.githubusercontent.com/moxi5445/lx-music-cloud/main/"];
  var CLOUD_VERSION = 202612262300;
  var CLOUD_VERSION_TEXT = "2026-12-26 23:00:03";
  var CLOUD_UPDATE_URL = "https://raw.githubusercontent.com/moxi5445/lx-music-cloud/main/lx-cloud.js";

  function cloudHttpGet(u, ms) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) { settled = true; reject(new Error('timeout')); }
      }, ms);
      try {
        LX.request(u, { method: 'GET' }, function (err, resp, body) {
          if (settled) return;
          settled = true; clearTimeout(timer);
          if (err) return reject(err);
          var sc = resp && (resp.statusCode != null ? resp.statusCode : resp.status);
          if (sc !== 200) return reject(new Error('http ' + sc));
          resolve(body);
        });
      } catch (e) {
        if (!settled) { settled = true; clearTimeout(timer); reject(e); }
      }
    });
  }
  // 多通道按序回退：任一通道成功且内容合法即返回，HTTP 失败/内容非法均尝试下一通道
  function cloudFetch(rel, isJson, ms) {
    var i = 0;
    function handle(b) {
      if (!isJson) return typeof b === 'string' ? b : (b && b.toString ? b.toString() : '');
      var j = typeof b === 'string' ? JSON.parse(b) : b;
      if (!j || typeof j !== 'object') throw new Error('bad manifest');
      return j;
    }
    function attempt() {
      if (i >= CLOUD_CHANNELS.length) return Promise.reject(new Error('all channels failed'));
      var u = CLOUD_CHANNELS[i++] + rel;
      return cloudHttpGet(u, ms).then(handle).catch(attempt);
    }
    return attempt();
  }
  // 宿主动态执行能力探测：桌面 Electron 为 true；移动端 Hermes 等精简引擎为 false
  function cloudCanDyn() {
    try { return (new Function('return true'))() === true; } catch (e) { return false; }
  }
  function cloudMd5(s) {
    try {
      return LX.utils && LX.utils.crypto && LX.utils.crypto.md5 ? LX.utils.crypto.md5(s) : '';
    } catch (e) { return ''; }
  }
  // 动态执行单个远程成员：加载瞬间用成员专属 facade 替换全局 lx/window/self/global，执行完恢复
  function cloudBoot(code, m) {
    var st = { m: m, handler: null, sources: null };
    var facade = makeFacade(st);
    var sb = makeSandbox(facade);
    var g = REAL_GLOBAL;
    var saved = {};
    function swap(name, val) { try { saved[name] = g[name]; g[name] = val; } catch (e) {} }
    function restore(name) { try { g[name] = saved[name]; } catch (e) {} }
    swap('lx', facade); swap('window', sb); swap('self', sb); swap('global', sb);
    try { (new Function('"use strict";\n' + code))(); } catch (e) { st.handler = null; }
    restore('lx'); restore('window'); restore('self'); restore('global');
    return st;
  }
  function cloudCover(list) {
    var o = {};
    for (var i = 0; i < list.length; i++) {
      var st = list[i];
      if (!st.handler) continue;
      for (var p in st.m.caps) {
        if (o[p] == null || st.m.caps[p] > o[p]) o[p] = st.m.caps[p];
      }
    }
    return o;
  }
  function cloudSourcesEqual(a, b) {
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      var p = ka[i];
      if (!b[p] || (a[p].qualitys || []).join(',') !== (b[p].qualitys || []).join(',')) return false;
    }
    return true;
  }
  function cloudRefresh() {
    var bust = Date.now ? Date.now() : new Date().getTime();
    cloudFetch('manifest.json?t=' + bust, true, 6000).then(function (manifest) {
      if (!manifest || !manifest.sources || !manifest.sources.length) return;
      if (!cloudCanDyn()) {
        // 移动端：无法动态执行远程脚本，版本不一致时走官方 updateAlert 引导重新导入固定地址
        if (String(manifest.v) !== String(CLOUD_VERSION) && E.updateAlert) {
          try {
            LX.send(E.updateAlert, {
              log: '云更新音源发现新版本\n服务器构建：' + (manifest.updated || manifest.v)
                + '\n当前内置：' + CLOUD_VERSION_TEXT
                + '\n点击「更新」获取最新实测音源（导入地址永久有效）',
              updateUrl: CLOUD_UPDATE_URL,
            });
          } catch (e) {}
        }
        return;
      }
      // 桌面端：并发拉取成员（按通道回退），md5 防损坏/劫持，启动串行化在下载完成后顺序执行
      var jobs = manifest.sources.map(function (s) {
        return cloudFetch(s.f + '?svn=' + encodeURIComponent(manifest.v), false, 12000).then(function (code) {
          if (!code || code.length < 32) throw new Error('empty');
          if (s.md5 && cloudMd5(code) !== s.md5) throw new Error('md5 mismatch');
          var st = cloudBoot(code, { n: s.n, v: s.v || '', a: s.a || '', s: s.s || 0, caps: s.caps || {} });
          if (!st.handler) throw new Error('no handler');
          return st;
        }).catch(function () { return null; });
      });
      Promise.all(jobs).then(function (rs) {
        var ok = [];
        for (var i = 0; i < rs.length; i++) if (rs[i]) ok.push(rs[i]);
        if (!ok.length) return; // 远程全部失败：内联成员继续服务
        var oldC = cloudCover(states), newC = cloudCover(ok);
        // 远程平台覆盖窄于内置（部分失败/接口漂移）时保留内置，等待下轮
        if (Object.keys(newC).length < Object.keys(oldC).length) return;
        var oldSources = buildSources();
        states.splice(0, states.length);
        for (var j = 0; j < ok.length; j++) states.push(ok[j]);
        var newSources = buildSources();
        if (!cloudSourcesEqual(oldSources, newSources)) {
          try { LX.send(E.inited, { status: true, openDevTools: false, sources: newSources }); } catch (e) {}
        }
      });
    }).catch(function () { /* 配置不可达时静默：内置成员为最近一轮实测快照，可独立服务 */ });
  }
  setTimeout(cloudRefresh, 250);
})();
