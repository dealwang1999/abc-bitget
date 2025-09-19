import hmacSHA256 from 'crypto-js/hmac-sha256';
import Base64 from 'crypto-js/enc-base64';
import { AccessSign } from '@/constants';

class CheckSign {
  static secretKey = AccessSign;
  /**
   * 生成签名
   * @param {string} timestamp - 时间戳
   * @param {string} method - HTTP方法 (GET, POST, etc.)
   * @param {string} requestPath - 请求路径
   * @param {string} queryString - 查询字符串 (需要按字母顺序排序)
   * @param {string} body - 请求体
   * @param {string} secretKey - 密钥
   * @returns {string} Base64编码的签名
   */
  static generate(timestamp, method, requestPath, queryString, body) {
    try {
      method = method.toUpperCase();
      var data = '';
      if (method === 'POST' && body != null) {
        data = JSON.stringify(body);
      } else if (method === 'GET' && queryString != null) {
        data = queryString;
      }

      // 构建预哈希字符串
      const preHash = timestamp + method + requestPath + data;
      console.log('aaaaa === xxxxx', preHash);

      // 生成HMAC-SHA256签名
      const hash = hmacSHA256(preHash, CheckSign.secretKey);

      // 转换为Base64
      const signature = Base64.stringify(hash);

      return signature;
    } catch (error) {
      console.error('生成签名时出错:', error);
      throw error;
    }
  }

  static get(timestamp, requestPath, queryString) {
    return CheckSign.generate(timestamp, 'GET', requestPath, queryString);
  }

  static post(timestamp, requestPath, body) {
    return CheckSign.generate(timestamp, 'POST', requestPath, null, body);
  }

  /**
   * 测试签名生成
   */
  static test() {
    try {
      // POST请求签名示例
      // const timestamp = "1684813405151";
      // const body = "{\"symbol\":\"TRXUSDT\",\"marginCoin\":\"USDT\",\"size\":551,\"side\":\"buy\",\"orderType\":\"limit\",\"price\":0.0555,\"force\":\"normal\"}";
      // const sign = CheckSign.generate(timestamp, "POST", "/api/v2/mix/order/place-order", null, body, this.secretKey);
      // console.log("POST sign:", sign);

      // GET请求签名示例
      const sign = CheckSign.get('/api/v2/mix/account/account', 'marginCoin=usdt&symbol=btcusdt');
      console.log('GET sign:', sign);

      return sign;
    } catch (error) {
      console.error('测试签名生成失败:', error);
      throw error;
    }
  }
}

export default CheckSign;
