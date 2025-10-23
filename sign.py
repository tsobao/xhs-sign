import hashlib
import json
import time
import random
import struct
from urllib.parse import quote

# 自定义Base64字母表（来自 xhs.js 的 c 数组）
CUSTOM_BASE64_CHARS = [
    "Z", "m", "s", "e", "r", "b", "B", "o", "H", "Q", "t", "N", "P", "+", "w", "O",
    "c", "z", "a", "/", "L", "p", "n", "g", "G", "8", "y", "J", "q", "4", "2", "K",
    "W", "Y", "j", "0", "D", "S", "f", "d", "i", "k", "x", "3", "V", "T", "1", "6",
    "I", "l", "U", "A", "F", "M", "9", "7", "h", "E", "C", "v", "u", "R", "X", "5"
]

# Base58编码字母表
BASE58_ALPHABET = "NOPQRStuvwxWXYZabcyz012DEFTKLMdefghijkl4563GHIJBC7mnop89+/"
BASE58_BASE = 58


def encode_base58(data):
    """Base58编码"""
    num = int.from_bytes(data, byteorder='big')
    if num == 0:
        return BASE58_ALPHABET[0]
    
    result = []
    while num > 0:
        num, mod = divmod(num, BASE58_BASE)
        result.append(BASE58_ALPHABET[mod])
    
    return ''.join(reversed(result))


def compute_value(seed):
    """计算种子值"""
    s15 = seed >> 15
    s13 = seed >> 13
    s12 = seed >> 12
    s10 = seed >> 10
    xor_part = (s15 & ~s13) | (s13 & ~s15)
    return ((xor_part ^ s12 ^ s10) << 31) & 0xFFFFFFFF


def xor_bytes(arr, seed):
    """异或操作"""
    res = bytearray(len(arr))
    for i in range(len(arr)):
        res[i] = arr[i] ^ (seed & 0xFF)
        seed = compute_value(seed) | (seed >> 1)
        seed &= 0xFFFFFFFF
    return bytes(res)


def hash_xor(hash_str, xor_key):
    """哈希异或"""
    data = bytes.fromhex(hash_str)
    ret = bytearray(len(data))
    for i, b in enumerate(data):
        ret[i] = b ^ xor_key
    return bytes(ret[:8])


def bytes_prefix_len(s):
    """字节前缀长度"""
    data = s.encode('utf-8')
    if len(data) > 255:
        raise ValueError("string too long for 1-byte length prefix")
    return bytes([len(data)]) + data


def encode_timestamp(ts, randomize_first=False):
    """编码时间戳"""
    key = bytes([41, 41, 41, 41, 41, 41, 41, 41])
    arr = struct.pack('<Q', ts)  # Little-endian uint64
    encoded = bytearray(8)
    for i in range(8):
        encoded[i] = arr[i] ^ key[i]
    if randomize_first:
        encoded[0] = random.randint(0, 255)
    return bytes(encoded)


def build_x3(rand_num, ts, startup_ts, hash_str, a1, platform, params):
    """构建X3数据"""
    arr = bytearray()
    
    # 固定头 4 字节
    arr.extend([119, 104, 96, 41])
    
    # 随机数
    rand_data = struct.pack('<I', rand_num)
    arr.extend(rand_data)
    
    # 时间戳
    arr.extend(encode_timestamp(ts, True))
    
    # 启动时间戳
    arr.extend(struct.pack('<Q', startup_ts))
    
    # 固定整数 4 1269
    arr.extend(struct.pack('<I', 4))
    arr.extend(struct.pack('<I', 1269))
    
    # params长度
    arr.extend(struct.pack('<I', len(params)))
    
    # hash异或
    arr.extend(hash_xor(hash_str, rand_data[0]))
    
    # a1 和 platform
    arr.extend(bytes_prefix_len(a1))
    arr.extend(bytes_prefix_len(platform))
    
    # 固定尾部
    tail = [1, random.randint(0, 255), 249, 83, 102, 103, 201, 181, 128, 99, 94, 7, 68, 250, 132, 21]
    arr.extend(tail)
    
    return bytes(arr)


def mnsv2(hash_str, a1, platform, params):
    """生成mnsv2字符串（原window.mnsv2）"""
    # 初始化随机数生成器
    random.seed()
    
    rand_num = random.randint(0, 0xFFFFFFFF)
    ts = int(time.time() * 1000)
    startup_ts = ts - random.randint(1000, 5000)
    
    x3 = build_x3(rand_num, ts, startup_ts, hash_str, a1, platform, params)
    data = xor_bytes(x3, 858975407)
    str_encoded = encode_base58(data)
    return "mns0101_" + str_encoded


def triplet_to_base64(e):
    """将3字节转换为4个base64字符"""
    return (CUSTOM_BASE64_CHARS[e >> 18 & 63] + 
            CUSTOM_BASE64_CHARS[e >> 12 & 63] + 
            CUSTOM_BASE64_CHARS[e >> 6 & 63] + 
            CUSTOM_BASE64_CHARS[63 & e])


def encode_chunk(e, a, r):
    """编码字节块"""
    d = []
    s = a
    while s < r:
        c = ((e[s] << 16 & 0xff0000) + 
             (e[s + 1] << 8 & 0xff00) + 
             (255 & e[s + 2]))
        d.append(triplet_to_base64(c))
        s += 3
    return "".join(d)


def b64_encode(e):
    """自定义Base64编码"""
    r = len(e)
    d = r % 3
    s = []
    f = 16383
    u = 0
    l = r - d
    
    while u < l:
        s.append(encode_chunk(e, u, u + f if u + f <= l else l))
        u += f
    
    if d == 1:
        a = e[r - 1]
        s.append(CUSTOM_BASE64_CHARS[a >> 2] + 
                CUSTOM_BASE64_CHARS[a << 4 & 63] + "==")
    elif d == 2:
        a = (e[r - 2] << 8) + e[r - 1]
        s.append(CUSTOM_BASE64_CHARS[a >> 10] + 
                CUSTOM_BASE64_CHARS[a >> 4 & 63] + 
                CUSTOM_BASE64_CHARS[a << 2 & 63] + "=")
    
    return "".join(s)


def encode_utf8(e):
    """UTF8编码"""
    a = quote(e, safe='')
    r = []
    c = 0
    while c < len(a):
        d = a[c]
        if d == "%":
            s = int(a[c + 1:c + 3], 16)
            r.append(s)
            c += 3
        else:
            r.append(ord(d))
            c += 1
    return r


def get_md5(data):
    """计算MD5"""
    return hashlib.md5(data.encode('utf-8')).hexdigest()


def generate_sign(api_path, json_data, cookies_dict):
    """
    生成签名
    
    Args:
        api_path: API路径，例如 '/api/sns/web/v1/feed'
        json_data: JSON数据对象（dict）
        cookies_dict: cookies字典，需要包含 'a1' 键
    
    Returns:
        签名字典，包含 X_s, X_s_common, X_t
    """
    # 获取 a1 值
    a1 = cookies_dict.get('a1', '')
    
    # 构造完整的参数字符串（API路径 + JSON字符串）
    json_str = json.dumps(json_data, separators=(',', ':'), ensure_ascii=False)
    params = api_path + json_str
    
    # 计算MD5
    md5_hash = get_md5(params)
    
    print(f"参数字符串: {params}")
    print(f"MD5: {md5_hash}")
    
    # 调用 mnsv2 生成 x3（对应 JS 中的 window.mnsv2）
    platform = "xhs-pc-web"
    x3 = mnsv2(md5_hash, a1, platform, params)
    
    # 构造 f 对象
    f = {
        "x0": "4.2.6",
        "x1": "xhs-pc-web",
        "x2": "Mac OS",
        "x3": x3,
        "x4": "object"
    }
    
    print(f"签名对象: {f}")
    
    # 生成 X-s
    f_json = json.dumps(f, separators=(',', ':'))
    f_encoded = encode_utf8(f_json)
    X_s = "XYS_" + b64_encode(f_encoded)
    
    # 构造 y 对象
    y = {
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
    
    # 生成 X-s-common
    y_json = json.dumps(y, separators=(',', ':'))
    y_encoded = encode_utf8(y_json)
    X_s_common = b64_encode(y_encoded)
    
    # 生成 X-t（时间戳）
    X_t = str(int(time.time() * 1000))
    
    return {
        'X-s': X_s,
        'X-s-common': X_s_common,
        'X-t': X_t
    }


def generate_curl(url, json_data, cookies_dict, headers=None):
    """
    生成完整的 curl 命令
    
    Args:
        url: 完整URL
        json_data: JSON数据对象（dict）
        cookies_dict: cookies字典
        headers: 额外的headers（dict）
    
    Returns:
        curl命令字符串
    """
    # 从URL中提取API路径
    if '?' in url:
        api_path = url.split('?')[0].replace('https://edith.xiaohongshu.com', '')
    else:
        api_path = url.replace('https://edith.xiaohongshu.com', '')
    
    # 生成签名
    sign_data = generate_sign(api_path, json_data, cookies_dict)
    
    print(f"\nX-s: {sign_data['X-s']}")
    print(f"X-s-common: {sign_data['X-s-common']}")
    print(f"X-t: {sign_data['X-t']}")
    
    # 构造 cookies 字符串
    cookie_str = '; '.join([f"{k}={v}" for k, v in cookies_dict.items()])
    
    # 构造 curl 命令
    curl_parts = [
        f"curl '{url}'",
        "  -H 'content-type: application/json;charset=UTF-8'",
        f"  -b '{cookie_str}'",
        "  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'",
        f"  -H 'x-s: {sign_data['X-s']}'",
        f"  -H 'x-s-common: {sign_data['X-s-common']}'",
        f"  -H 'x-t: {sign_data['X-t']}'"
    ]
    
    # 添加额外的 headers
    if headers:
        for key, value in headers.items():
            curl_parts.append(f"  -H '{key}: {value}'")
    
    # 添加 JSON 数据
    json_str = json.dumps(json_data, separators=(',', ':'), ensure_ascii=False)
    curl_parts.append(f"  --data-raw '{json_str}'")
    
    curl_cmd = " \\\n".join(curl_parts)
    
    return curl_cmd, sign_data


if __name__ == "__main__":
    # 测试示例
    url = "https://edith.xiaohongshu.com/api/sns/web/v1/feed"
    
    json_data = {
        "source_note_id": "68dcfe7c0000000007001914",
        "image_formats": ["jpg", "webp", "avif"],
        "extra": {"need_body_topic": "1"},
        "xsec_source": "pc_search",
        "xsec_token": "ABvX9Yw6BDsusd-qR1JkVRB8iQnvIfORbuYDQC9z-3Ax8="
    }
    
    cookies = {
        "abRequestId": "bfdbf862-1dba-5a4e-8ec6-a4456e43b9df",
        "webBuild": "4.83.0",
        "xsecappid": "xhs-pc-web",
        "a1": "199ebeb1b46cum7cffi8zj6bxe1man1so5fb8wb3630000412513",
        "webId": "187624037ebb1517202cf6a0689990c8",
        "gid": "yjjdDdDJiilYyjjdDdDyD2ED4KS76WSii3YuiqKVKDCdyDq860IyMY8884yJ2yq8DSYyDSf2",
        "web_session": "0400698d0b02fd09aa8635e8c53a4b709995b8",
        "acw_tc": "0a4aba3017606241188882231e80f44d501041293d2e73136587c5c6bee5e9",
        "websectiga": "8886be45f388a1ee7bf611a69f3e174cae48f1ea02c0f8ec3256031b8be9c7ee",
        "sec_poison_id": "62b8ad14-6f06-434c-8b8d-697ae2618cc2",
        "loadts": "1760624249494",
        "unread": '{%22ub%22:%2268e48a0e0000000004000222%22%2C%22ue%22:%2268e90aea000000000301d748%22%2C%22uc%22:22}'
    }
    
    print("=" * 80)
    print("生成签名和 curl 命令")
    print("=" * 80)
    
    curl_cmd, sign_data = generate_curl(url, json_data, cookies)
    
    print("\n" + "=" * 80)
    print("完整 CURL 命令:")
    print("=" * 80)
    print(curl_cmd)

