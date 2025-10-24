import 'antd/dist/reset.css';
import "./styles/global.css"
import { AuthProvider } from '../components/AuthProvider';
import { ConfigProvider, theme as antdTheme } from 'antd';

export const metadata = {
  title: 'Full UI Pastel',
  description: 'Pastel temalı Next.js + Ant Design proje',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <ConfigProvider
          theme={{
            algorithm: antdTheme.defaultAlgorithm,
            token: {
              colorPrimary: '#a5b4fc',
              colorPrimaryHover: '#818cf8',
              colorBgLayout: 'var(--bg-app)',
              colorBgContainer: 'var(--bg-card)',
              colorText: 'var(--text-main)',
              colorBorder: 'rgba(0,0,0,0.06)',
              borderRadius: 12,
            },
          }}
        >
          <AuthProvider>{children}</AuthProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
