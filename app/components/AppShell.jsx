'use client';
import { Layout, Menu, Button, Typography } from 'antd';
import { PieChartOutlined, CheckSquareOutlined, ReadOutlined, LoginOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';

const { Header, Sider, Content } = Layout;

export default function AppShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const items = [
    { key: '/dashboard', icon: <PieChartOutlined />, label: <Link href="/dashboard">Dashboard</Link> },
    { key: '/todos', icon: <CheckSquareOutlined />, label: <Link href="/todos">Todo</Link> },
    { key: '/blog', icon: <ReadOutlined />, label: <Link href="/blog">Blog</Link> },
  ];

  return (
    <Layout className="app-wrapper">
      <Sider breakpoint="lg" collapsedWidth="0" className="app-sider">
        <div className="app-logo">Full UI</div>
        <Menu mode="inline" selectedKeys={[pathname]} items={items} className="app-menu" theme="light" />
      </Sider>

      <Layout style={{ background: 'var(--bg-app)' }}>
        <Header className="app-header">
          <Typography.Text>{user ? `Merhaba, ${user.name}` : 'Hoş geldin'}</Typography.Text>
          {user ? (
            <Button type="link" onClick={() => { logout(); router.push('/login'); }} icon={<LoginOutlined />} style={{ color: 'var(--text-main)' }}>
              Çıkış Yap
            </Button>
          ) : (
            <Button type="link" icon={<LoginOutlined />} style={{ color: 'var(--text-main)' }}>
              <Link href="/login">Giriş Yap</Link>
            </Button>
          )}
        </Header>

        <Content className="app-content-outer">
          <div className="app-content-inner">{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
}
