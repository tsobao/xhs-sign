let c = [
    "Z",
    "m",
    "s",
    "e",
    "r",
    "b",
    "B",
    "o",
    "H",
    "Q",
    "t",
    "N",
    "P",
    "+",
    "w",
    "O",
    "c",
    "z",
    "a",
    "/",
    "L",
    "p",
    "n",
    "g",
    "G",
    "8",
    "y",
    "J",
    "q",
    "4",
    "2",
    "K",
    "W",
    "Y",
    "j",
    "0",
    "D",
    "S",
    "f",
    "d",
    "i",
    "k",
    "x",
    "3",
    "V",
    "T",
    "1",
    "6",
    "I",
    "l",
    "U",
    "A",
    "F",
    "M",
    "9",
    "7",
    "h",
    "E",
    "C",
    "v",
    "u",
    "R",
    "X",
    "5"
]


let _c = '/api/sns/web/v1/feed{"source_note_id":"68dcfe7c0000000007001914","image_formats":["jpg","webp","avif"],"extra":{"need_body_topic":"1"},"xsec_source":"pc_search","xsec_token":"ABvX9Yw6BDsusd-qR1JkVRB8iQnvIfORbuYDQC9z-3Ax8="}'

function wordsToBytes(e) {
    for (var a = [], r = 0; r < 32 * e.length; r += 8)
        a.push(e[r >>> 5] >>> 24 - r % 32 & 255);
    return a
}

function bytesToHex(e) {
    for (var a = [], r = 0; r < e.length; r++)
        a.push((e[r] >>> 4).toString(16)),
        a.push((15 & e[r]).toString(16));
    return a.join("")
}

function stringToBytes(e) {
    for (var a = [], r = 0; r < e.length; r++)
        a.push(255 & e.charCodeAt(r));
    return a
}

function bytesToWords(e) {
    for (var a = [], r = 0, c = 0; r < e.length; r++,
    c += 8)
        a[c >>> 5] |= e[r] << 24 - c % 32;
    return a
}

function rotl(e, a) {
    return e << a | e >>> 32 - a
}

function endian(e) {
    if (e.constructor == Number)
        return 0xff00ff & rotl(e, 8) | 0xff00ff00 & rotl(e, 24);
    for (var a = 0; a < e.length; a++)
        e[a] = endian(e[a]);
    return e
}

var i = function i1(e, r) {
    e.constructor == String ? e = r && "binary" === r.encoding ? stringToBytes(e) : stringToBytes(e) : d(e) ? e = Array.prototype.slice.call(e, 0) : Array.isArray(e) || (e = e.toString());
    for (var f = bytesToWords(e), u = 8 * e.length, l = 0x67452301, _ = -0x10325477, b = -0x67452302, x = 0x10325476, p = 0; p < f.length; p++)
        f[p] = 0xff00ff & (f[p] << 8 | f[p] >>> 24) | 0xff00ff00 & (f[p] << 24 | f[p] >>> 8);
    f[u >>> 5] |= 128 << u % 32,
    f[14 + (u + 64 >>> 9 << 4)] = u;
    for (var v = i._ff, h = i._gg, g = i._hh, m = i._ii, p = 0; p < f.length; p += 16) {
        var y = l
          , w = _
          , E = b
          , T = x;
        l = v(l, _, b, x, f[p + 0], 7, -0x28955b88),
        x = v(x, l, _, b, f[p + 1], 12, -0x173848aa),
        b = v(b, x, l, _, f[p + 2], 17, 0x242070db),
        _ = v(_, b, x, l, f[p + 3], 22, -0x3e423112),
        l = v(l, _, b, x, f[p + 4], 7, -0xa83f051),
        x = v(x, l, _, b, f[p + 5], 12, 0x4787c62a),
        b = v(b, x, l, _, f[p + 6], 17, -0x57cfb9ed),
        _ = v(_, b, x, l, f[p + 7], 22, -0x2b96aff),
        l = v(l, _, b, x, f[p + 8], 7, 0x698098d8),
        x = v(x, l, _, b, f[p + 9], 12, -0x74bb0851),
        b = v(b, x, l, _, f[p + 10], 17, -42063),
        _ = v(_, b, x, l, f[p + 11], 22, -0x76a32842),
        l = v(l, _, b, x, f[p + 12], 7, 0x6b901122),
        x = v(x, l, _, b, f[p + 13], 12, -0x2678e6d),
        b = v(b, x, l, _, f[p + 14], 17, -0x5986bc72),
        _ = v(_, b, x, l, f[p + 15], 22, 0x49b40821),
        l = h(l, _, b, x, f[p + 1], 5, -0x9e1da9e),
        x = h(x, l, _, b, f[p + 6], 9, -0x3fbf4cc0),
        b = h(b, x, l, _, f[p + 11], 14, 0x265e5a51),
        _ = h(_, b, x, l, f[p + 0], 20, -0x16493856),
        l = h(l, _, b, x, f[p + 5], 5, -0x29d0efa3),
        x = h(x, l, _, b, f[p + 10], 9, 0x2441453),
        b = h(b, x, l, _, f[p + 15], 14, -0x275e197f),
        _ = h(_, b, x, l, f[p + 4], 20, -0x182c0438),
        l = h(l, _, b, x, f[p + 9], 5, 0x21e1cde6),
        x = h(x, l, _, b, f[p + 14], 9, -0x3cc8f82a),
        b = h(b, x, l, _, f[p + 3], 14, -0xb2af279),
        _ = h(_, b, x, l, f[p + 8], 20, 0x455a14ed),
        l = h(l, _, b, x, f[p + 13], 5, -0x561c16fb),
        x = h(x, l, _, b, f[p + 2], 9, -0x3105c08),
        b = h(b, x, l, _, f[p + 7], 14, 0x676f02d9),
        _ = h(_, b, x, l, f[p + 12], 20, -0x72d5b376),
        l = g(l, _, b, x, f[p + 5], 4, -378558),
        x = g(x, l, _, b, f[p + 8], 11, -0x788e097f),
        b = g(b, x, l, _, f[p + 11], 16, 0x6d9d6122),
        _ = g(_, b, x, l, f[p + 14], 23, -0x21ac7f4),
        l = g(l, _, b, x, f[p + 1], 4, -0x5b4115bc),
        x = g(x, l, _, b, f[p + 4], 11, 0x4bdecfa9),
        b = g(b, x, l, _, f[p + 7], 16, -0x944b4a0),
        _ = g(_, b, x, l, f[p + 10], 23, -0x41404390),
        l = g(l, _, b, x, f[p + 13], 4, 0x289b7ec6),
        x = g(x, l, _, b, f[p + 0], 11, -0x155ed806),
        b = g(b, x, l, _, f[p + 3], 16, -0x2b10cf7b),
        _ = g(_, b, x, l, f[p + 6], 23, 0x4881d05),
        l = g(l, _, b, x, f[p + 9], 4, -0x262b2fc7),
        x = g(x, l, _, b, f[p + 12], 11, -0x1924661b),
        b = g(b, x, l, _, f[p + 15], 16, 0x1fa27cf8),
        _ = g(_, b, x, l, f[p + 2], 23, -0x3b53a99b),
        l = m(l, _, b, x, f[p + 0], 6, -0xbd6ddbc),
        x = m(x, l, _, b, f[p + 7], 10, 0x432aff97),
        b = m(b, x, l, _, f[p + 14], 15, -0x546bdc59),
        _ = m(_, b, x, l, f[p + 5], 21, -0x36c5fc7),
        l = m(l, _, b, x, f[p + 12], 6, 0x655b59c3),
        x = m(x, l, _, b, f[p + 3], 10, -0x70f3336e),
        b = m(b, x, l, _, f[p + 10], 15, -1051523),
        _ = m(_, b, x, l, f[p + 1], 21, -0x7a7ba22f),
        l = m(l, _, b, x, f[p + 8], 6, 0x6fa87e4f),
        x = m(x, l, _, b, f[p + 15], 10, -0x1d31920),
        b = m(b, x, l, _, f[p + 6], 15, -0x5cfebcec),
        _ = m(_, b, x, l, f[p + 13], 21, 0x4e0811a1),
        l = m(l, _, b, x, f[p + 4], 6, -0x8ac817e),
        x = m(x, l, _, b, f[p + 11], 10, -0x42c50dcb),
        b = m(b, x, l, _, f[p + 2], 15, 0x2ad7d2bb),
        _ = m(_, b, x, l, f[p + 9], 21, -0x14792c6f),
        l = l + y >>> 0,
        _ = _ + w >>> 0,
        b = b + E >>> 0,
        x = x + T >>> 0
    }
    return endian([l, _, b, x])
};
i._ff = function(e, a, r, c, d, s, f) {
    var u = e + (a & r | ~a & c) + (d >>> 0) + f;
    return (u << s | u >>> 32 - s) + a
}
,
i._gg = function(e, a, r, c, d, s, f) {
    var u = e + (a & c | r & ~c) + (d >>> 0) + f;
    return (u << s | u >>> 32 - s) + a
}
,
i._hh = function(e, a, r, c, d, s, f) {
    var u = e + (a ^ r ^ c) + (d >>> 0) + f;
    return (u << s | u >>> 32 - s) + a
}
,
i._ii = function(e, a, r, c, d, s, f) {
    var u = e + (r ^ (a | ~c)) + (d >>> 0) + f;
    return (u << s | u >>> 32 - s) + a
}
,
i._blocksize = 16,
i._digestsize = 16;

function get_d(e,r=undefined) {
    if (null == e)
        throw Error("Illegal argument " + e);
    var c = wordsToBytes(i(e, r));
    return bytesToHex(c)
}

let d = get_d(_c);



console.log(_c)
console.log(d)


let x3 = window.mnsv2(_c,d)

var f = {
    "x0": "4.2.6",
    "x1": "xhs-pc-web",
    "x2": "Mac OS",
    "x3": x3,
    "x4": "object"
}

console.log(f)

function tripletToBase64(e) {
    return c[e >> 18 & 63] + c[e >> 12 & 63] + c[e >> 6 & 63] + c[63 & e]
}
function encodeChunk(e, a, r) {
    for (var c, d = [], s = a; s < r; s += 3)
        c = (e[s] << 16 & 0xff0000) + (e[s + 1] << 8 & 65280) + (255 & e[s + 2]),
        d.push(tripletToBase64(c));
    return d.join("")
}

function b64Encode(e) {
    for (var a, r = e.length, d = r % 3, s = [], f = 16383, u = 0, l = r - d; u < l; u += f)
        s.push(encodeChunk(e, u, u + f > l ? l : u + f));
    return 1 === d ? (a = e[r - 1],
    s.push(c[a >> 2] + c[a << 4 & 63] + "==")) : 2 === d && (a = (e[r - 2] << 8) + e[r - 1],
    s.push(c[a >> 10] + c[a >> 4 & 63] + c[a << 2 & 63] + "=")),
    s.join("")
}
function encodeUtf8(e) {
    for (var a = encodeURIComponent(e), r = [], c = 0; c < a.length; c++) {
        var d = a.charAt(c);
        if ("%" === d) {
            var s = parseInt(a.charAt(c + 1) + a.charAt(c + 2), 16);
            r.push(s),
            c += 2
        } else
            r.push(d.charCodeAt(0))
    }
    return r
}

let X_s = "XYS_" + (0,b64Encode)((0,encodeUtf8)(JSON.stringify(f)))

let y = {
    "s0": 3,
    "s1": "",
    "x0": "1",
    "x1": "4.2.6",
    "x2": "Mac OS",
    "x3": "xhs-pc-web",
    "x4": "4.83.0",
    "x5": "",
    "x6": "",
    "x7": "",
    "x8": "",
    "x9": "",
    "x10": 0,
    "x11": "normal"
}

let X_s_common = (0,b64Encode)((0,encodeUtf8)(JSON.stringify(y)))

let X_t = +new Date + "";

console.log('X-s：' + X_s)
console.log('X-s-common：' + X_s_common)
console.log('X-t：' + X_t)

const curl = `
curl 'https://edith.xiaohongshu.com/api/sns/web/v1/feed' \
  -H 'content-type: application/json;charset=UTF-8' \
  -b 'abRequestId=bfdbf862-1dba-5a4e-8ec6-a4456e43b9df; webBuild=4.83.0; xsecappid=xhs-pc-web; a1=199ebeb1b46cum7cffi8zj6bxe1man1so5fb8wb3630000412513; webId=187624037ebb1517202cf6a0689990c8; gid=yjjdDdDJiilYyjjdDdDyD2ED4KS76WSii3YuiqKVKDCdyDq860IyMY8884yJ2yq8DSYyDSf2; web_session=0400698d0b02fd09aa8635e8c53a4b709995b8; acw_tc=0a4aba3017606241188882231e80f44d501041293d2e73136587c5c6bee5e9; websectiga=8886be45f388a1ee7bf611a69f3e174cae48f1ea02c0f8ec3256031b8be9c7ee; sec_poison_id=62b8ad14-6f06-434c-8b8d-697ae2618cc2; loadts=1760624249494; unread={%22ub%22:%2268e48a0e0000000004000222%22%2C%22ue%22:%2268e90aea000000000301d748%22%2C%22uc%22:22}' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' \
  -H 'x-s: ${X_s}' \
  -H 'x-s-common: ${X_s_common}' \
  -H 'x-t: ${X_t}' \
  --data-raw '{"source_note_id":"68dcfe7c0000000007001914","image_formats":["jpg","webp","avif"],"extra":{"need_body_topic":"1"},"xsec_source":"pc_search","xsec_token":"ABvX9Yw6BDsusd-qR1JkVRB8iQnvIfORbuYDQC9z-3Ax8="}'
`
console.log('curl：' + curl)