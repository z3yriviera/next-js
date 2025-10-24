'use client';
import Protected from '@/components/Protected';
import AppShell from '@/components/AppShell';
import { getPost } from '@/components/BlogStore';
import { useParams, notFound } from 'next/navigation';
import { Card, Typography } from 'antd';

export default function BlogDetailPage() {
  const params = useParams();
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <Protected>
      <AppShell>
        <Card>
          <Typography.Title level={2}>{post.title}</Typography.Title>
          <Typography.Paragraph>{post.content}</Typography.Paragraph>
        </Card>
      </AppShell>
    </Protected>
  );
}
