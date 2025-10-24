'use client';
import { Card, Form, Input, Button, message } from 'antd';
import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const onFinish = async (values) => {
    await register(values);
    message.success('Kayıt başarılı!');
    router.push('/dashboard');
  };

  return (
    <div style={{display:'grid',placeItems:'center',minHeight:'100vh',background:'var(--bg-app)'}}>
      <Card title="Kayıt Ol" style={{ width: 400, boxShadow:'var(--shadow-card)' }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Ad" name="name" rules={[{ required:true }]}><Input /></Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required:true, type:'email' }]}><Input /></Form.Item>
          <Form.Item label="Şifre" name="password" rules={[{ required:true }]}><Input.Password /></Form.Item>
          <Button type="primary" htmlType="submit" block>Kayıt Ol</Button>
          <div style={{ marginTop: 12 }}>Zaten hesabın var mı? <Link href="/login">Giriş Yap</Link></div>
        </Form>
      </Card>
    </div>
  );
}
