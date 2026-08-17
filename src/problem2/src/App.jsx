import React from 'react';
import { App as AntdApp, ConfigProvider } from 'antd';
import themeConfig from './constant/theme';
import SwapPage from './pages/swap';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: themeConfig.colors.primary,
          borderRadius: 12,
        },
      }}
    >
      {' '}
      <AntdApp
        notification={{ stack: true, placement: 'topRight', duration: 5 }}
      >
        <SwapPage />
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
