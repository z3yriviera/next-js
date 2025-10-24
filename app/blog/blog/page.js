'use client';
import Protected from '@/components/Protected';
import AppShell from '@/components/AppShell';
import { getPosts, addPost } from '@/components/BlogStore';
import { useState } from 'react';
import { Card, List, Button, Modal, Form, Input } from 'antd';
import Link from 'next/link';

export default function BlogPage() {
  const [list, setList] = useState(getPosts());
  const [open, setOpen] = useState(false);

  const onCreate = (values) => {
    addPost(values);
    setList(getPosts());
    setOpen(false);
  };

  return (
    <Protected>
      <AppShell>
        <Card title="Blog" extra={<Button type="primary" onClick={() => setOpen(true)}>Yeni Yazı</Button>}>
          <List
            dataSource={list}
            renderItem={item => (
              <List.Item>
                <List.Item.Meta title={<Link href={`/blog/${item.slug}`}>{item.title}</Link>} description={item.excerpt} />
              </List.Item>
            )}
          />
        </Card>

        <Modal open={open} title="Yeni Yazı" onCancel={() => setOpen(false)} footer={null}>
          <Form layout="vertical" onFinish={onCreate}>
            <Form.Item label="Başlık" name="title" rules={[{required:true}]}><Input /></Form.Item>
            <Form.Item label="Özet" name="excerpt" rules={[{required:true}]}><Input /></Form.Item>
            <Form.Item label="İçerik" name="content" rules={[{required:true}]}><Input.TextArea rows={6} /></Form.Item>
            <Button type="primary" htmlType="submit" block>Kaydet</Button>
          </Form>
        </Modal>
      </AppShell>
    </Protected>
  );
}
