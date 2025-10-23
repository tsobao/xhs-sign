# 小红书API签名生成工具使用指南

## 项目简介

本项目提供了小红书API签名生成的JavaScript和Python实现，用于生成请求所需的签名参数（X-s、X-s-common、X-t），支持生成完整的curl命令。

## 文件说明

- `sign.py` - Python版本的签名生成工具
- `xhs.js` - JavaScript版本的签名生成工具
- `VM.js` - JavaScript虚拟机环境（包含window.mnsv2函数）
- `xhs.html` - HTML测试页面

## Python版本使用指南

### 环境要求

```bash
pip install hashlib json time random struct urllib
```

### 基本使用方法

#### 1. 导入模块

```python
from sign import generate_sign, generate_curl
```

#### 2. 生成签名

```python
# 准备参数
api_path = "/api/sns/web/v1/feed"
json_data = {
    "source_note_id": "68dcfe7c0000000007001914",
    "image_formats": ["jpg", "webp", "avif"],
    "extra": {"need_body_topic": "1"},
    "xsec_source": "pc_search",
    "xsec_token": "ABvX9Yw6BDsusd-qR1JkVRB8iQnvIfORbuYDQC9z-3Ax8="
}

cookies = {
    "a1": "199ebeb1b46cum7cffi8zj6bxe1man1so5fb8wb3630000412513",
    "webBuild": "4.83.0",
    "xsecappid": "xhs-pc-web",
    # ... 其他cookies
}

# 生成签名
sign_data = generate_sign(api_path, json_data, cookies)
print(f"X-s: {sign_data['X-s']}")
print(f"X-s-common: {sign_data['X-s-common']}")
print(f"X-t: {sign_data['X-t']}")
```

#### 3. 生成完整curl命令

```python
url = "https://edith.xiaohongshu.com/api/sns/web/v1/feed"
curl_cmd, sign_data = generate_curl(url, json_data, cookies)
print(curl_cmd)
```

#### 4. 运行测试示例

```bash
python sign.py
```

### 核心函数说明

#### `generate_sign(api_path, json_data, cookies_dict)`

生成签名参数

**参数：**
- `api_path`: API路径，如 '/api/sns/web/v1/feed'
- `json_data`: JSON数据对象（字典）
- `cookies_dict`: cookies字典，必须包含 'a1' 键

**返回：**
- 包含 X-s、X-s-common、X-t 的字典

#### `generate_curl(url, json_data, cookies_dict, headers=None)`

生成完整的curl命令

**参数：**
- `url`: 完整URL
- `json_data`: JSON数据对象
- `cookies_dict`: cookies字典
- `headers`: 额外的headers（可选）

**返回：**
- curl命令字符串和签名数据

## JavaScript版本使用指南

### 环境要求

- 现代浏览器环境
- 需要VM.js提供的window.mnsv2函数

### 基本使用方法

#### 1. 在浏览器中使用

```html
<!DOCTYPE html>
<html>
<head>
    <title>XHS签名生成</title>
</head>
<body>
    <script src="./VM.js"></script>
    <script src="./xhs.js"></script>
    <script>
        // 签名已自动生成并输出到控制台
        // 查看浏览器开发者工具的控制台
    </script>
</body>
</html>
```

#### 2. 自定义参数

修改`xhs.js`中的以下变量：

```javascript
// 修改API路径和参数
let _c = '/api/sns/web/v1/feed{"source_note_id":"你的参数"}';

// 修改cookies
const curl = `
curl 'https://edith.xiaohongshu.com/api/sns/web/v1/feed' \
  -H 'content-type: application/json;charset=UTF-8' \
  -b '你的cookies字符串' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' \
  -H 'x-s: ${X_s}' \
  -H 'x-s-common: ${X_s_common}' \
  -H 'x-t: ${X_t}' \
  --data-raw '你的JSON数据'
`
```

### 核心算法说明

#### 签名生成流程

1. **参数拼接**: API路径 + JSON字符串
2. **MD5计算**: 对拼接后的字符串计算MD5
3. **mnsv2生成**: 使用MD5、a1、platform等参数生成x3
4. **Base64编码**: 使用自定义Base64字母表编码
5. **UTF8编码**: 对JSON字符串进行UTF8编码
6. **最终签名**: 生成X-s、X-s-common、X-t三个签名参数

#### 关键组件

- **自定义Base64字母表**: 与标准Base64不同的字符映射
- **Base58编码**: 用于mnsv2字符串生成
- **异或加密**: 多层异或操作增强安全性
- **时间戳处理**: 包含当前时间和启动时间

## 使用注意事项

### 1. Cookie要求

- `a1` cookie是必需的，用于身份验证
- 其他cookies如`webBuild`、`xsecappid`等也需要正确设置
- cookies需要从真实的小红书网页获取

### 2. 参数格式

- JSON数据必须严格按照API要求格式
- 时间戳使用毫秒级Unix时间戳
- 字符串编码使用UTF-8

### 3. 安全考虑

- 不要在客户端暴露敏感信息
- 定期更新cookies和签名算法
- 遵守小红书的使用条款

### 4. 调试技巧

- Python版本会输出详细的调试信息
- JavaScript版本在控制台输出所有中间结果
- 可以通过对比两个版本的输出来验证正确性

## 常见问题

### Q: 签名验证失败怎么办？

A: 检查以下几点：
- a1 cookie是否正确且有效
- JSON数据格式是否正确
- API路径是否完整
- 时间戳是否在有效范围内

### Q: 如何获取有效的cookies？

A: 
1. 打开小红书网页版
2. 登录你的账号
3. 打开浏览器开发者工具
4. 在Network标签页中找到API请求
5. 复制Request Headers中的Cookie值

### Q: 两个版本的签名结果不一致？

A: 检查：
- 参数是否完全相同
- 时间戳是否同步
- 编码方式是否一致

## 更新日志

- 支持小红书最新API签名算法
- 提供Python和JavaScript双版本实现
- 支持自动生成curl命令
- 包含完整的调试输出

## 免责声明

本工具仅供学习和研究使用，请遵守相关法律法规和小红书的使用条款。使用者需自行承担使用风险。
