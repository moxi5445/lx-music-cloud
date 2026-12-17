/**
 * @name 万象音乐源（自填密钥）
 * @description 基于万象数据API (api.vsaa.cn) 的音乐解析源，需填写自己的密钥。支持网易云/酷我/酷狗/咪咕/汽水/QQ/B站/JOOX。
 * @version 1.5.0
 * @author 万象整合
 */
const { EVENT_NAMES, request, on, send } = globalThis.lx

// ⚠️ 在此行填写你的万象 API 密钥后导入
const API_KEY = 'sk-0bdd0b1fcbd6f4b4aa31f1421e498bd9'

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
