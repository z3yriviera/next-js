'use client';
import { Card, Form, Input, Button, message } from 'antd';
import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const onFinish = async (values) => {
    await login(values);
    message.success('Giriş başarılı!');
    router.push('/dashboard');
  };

  return (
    <div style={{display:'grid',placeItems:'center',minHeight:'100vh',background:'var(--bg-app)'}}>
      <Card title="Giriş Yap" style={{ width: 400, boxShadow:'var(--shadow-card)' }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Email" name="email" rules={[{ required:true, type:'email' }]}><Input /></Form.Item>
          <Form.Item label="Şifre" name="password" rules={[{ required:true }]}><Input.Password /></Form.Item>
          <Button type="primary" htmlType="submit" block>Giriş Yap</Button>
          <div style={{ marginTop: 12 }}>Hesabın yok mu? <Link href="/register">Kayıt Ol</Link></div>
        </Form>
      </Card>
    </div>
  );
}
