'use client';
import Protected from '@/components/Protected';
import AppShell from '@/components/AppShell';
import { useEffect, useState } from 'react';
import { loadTodos, saveTodos } from '@/components/TodoStore';
import { Button, Card, Form, Input, List, Checkbox, Space, message } from 'antd';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);

  useEffect(() => { setTodos(loadTodos()); }, []);

  const addTodo = ({ text }) => {
    const next = [...todos, { id: Date.now(), text, done:false }];
    setTodos(next); saveTodos(next); message.success('Eklendi');
  };

  const toggle = (id) => {
    const next = todos.map(t => t.id===id ? { ...t, done:!t.done } : t);
    setTodos(next); saveTodos(next);
  };

  const remove = (id) => {
    const next = todos.filter(t => t.id!==id);
    setTodos(next); saveTodos(next); message.info('Silindi');
  };

  return (
    <Protected>
      <AppShell>
        <Card title="Todo List">
          <Form layout="inline" onFinish={addTodo}>
            <Form.Item name="text" rules={[{ required:true, message:'Bir şey yaz' }]}>
              <Input placeholder="Yapılacak..." />
            </Form.Item>
            <Form.Item><Button type="primary" htmlType="submit">Ekle</Button></Form.Item>
          </Form>

          <List
            style={{ marginTop: 16 }}
            dataSource={todos}
            renderItem={(item) => (
              <List.Item actions={[<Button danger onClick={() => remove(item.id)} key="del">Sil</Button>]}>
                <Space>
                  <Checkbox checked={item.done} onChange={() => toggle(item.id)} />
                  <span style={{ textDecoration: item.done ? 'line-through' : 'none' }}>{item.text}</span>
                </Space>
              </List.Item>
            )}
          />
        </Card>
      </AppShell>
    </Protected>
  );
}
