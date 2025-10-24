'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { Spin } from 'antd';

export default function Protected({ children }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      const raw = localStorage.getItem('demo_user');
      if (!raw) router.replace('/login');
    }
  }, [user, router]);

  if (user === null && !localStorage.getItem('demo_user')) {
    return (
      <div style={{display:'flex',height:'100vh',alignItems:'center',justifyContent:'center'}}>
        <Spin size="large" />
      </div>
    );
  }

  return children;
}
