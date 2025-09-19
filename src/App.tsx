import React, { useLayoutEffect } from 'react';
import {
  useMixAccountSetLeverageMutation,
  useMixOrderPlaceOrderMutation,
  usePublicTimeQuery,
} from './network/injectEndpoint';
import useWebSocket from 'react-use-websocket';
import { PublicWebsocketDomain } from './constants';
function App() {
  usePublicTimeQuery({});
  const [mixOrderPlaceOrder] = useMixOrderPlaceOrderMutation();
  const [mixAccountSetLeverage] = useMixAccountSetLeverageMutation();
  const { sendMessage, lastMessage, readyState } = useWebSocket(PublicWebsocketDomain, {
    shouldReconnect: () => true,
    reconnectInterval: 3000,
    reconnectAttempts: 10,
    onOpen: () => console.log('WebSocket连接已打开'),
    onClose: () => console.log('WebSocket连接已关闭'),
    onError: error => console.error('WebSocket错误:', error),
  });

  useLayoutEffect(() => {
    if (readyState === 1) {
      const subscriptionMessage = {
        op: 'subscribe',
        args: [
          {
            instType: 'USDT-FUTURES',
            channel: 'candle1m',
            instId: 'BTCUSDT',
          },
        ],
      };
      sendMessage(JSON.stringify(subscriptionMessage));
    }
  }, [readyState, sendMessage]);

  useLayoutEffect(() => {
    // mixAccountSetLeverage({
    //   symbol: 'SANDUSDT',
    //   productType: 'USDT-FUTURES',
    //   marginCoin: 'USDT',
    //   leverage: '75',
    // });
  }, []);
  useLayoutEffect(() => {
    // mixOrderPlaceOrder({
    //   symbol: 'SANDUSDT',
    //   productType: 'USDT-FUTURES',
    //   marginMode: 'crossed',
    //   marginCoin: 'USDT',
    //   size: '22',
    //   // price: '0.31225',
    //   side: 'buy',
    //   orderType: 'market',
    //   // force: 'gtc',
    //   presetStopSurplusExecutePrice: '0.4', // 止盈价格
    //   presetStopLossExecutePrice: '0.2', // 止损价格
    // });
  }, []);
  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}

export default App;
