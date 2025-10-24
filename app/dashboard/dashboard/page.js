'use client';
import Protected from '@/components/Protected';
import AppShell from '@/components/AppShell';
import { Card, Col, Row, Statistic, Table } from 'antd';
import dayjs from 'dayjs';

const data = [
  { key:1, name:'Sipariş #1023', status:'Tamamlandı', date:'2025-10-01' },
  { key:2, name:'Sipariş #1024', status:'Hazırlanıyor', date:'2025-10-05' },
  { key:3, name:'Sipariş #1025', status:'İade', date:'2025-10-10' },
];

export default function DashboardPage() {
  return (
    <Protected>
      <AppShell>
        <Row gutter={[16,16]}>
          <Col xs={24} md={8}><Card><Statistic title="Aylık Satış" value={12890} suffix="₺" /></Card></Col>
          <Col xs={24} md={8}><Card><Statistic title="Yeni Kullanıcı" value={57} /></Card></Col>
          <Col xs={24} md={8}><Card><Statistic title="Dönüşüm Oranı" value={3.9} suffix="%" precision={1} /></Card></Col>
          <Col span={24}>
            <Card title="Son İşlemler">
              <Table
                dataSource={data}
                columns={[
                  { title:'Ad', dataIndex:'name' },
                  { title:'Durum', dataIndex:'status' },
                  { title:'Tarih', dataIndex:'date', render:(v)=> dayjs(v).format('DD.MM.YYYY') },
                ]}
                pagination={false}
              />
            </Card>
          </Col>
        </Row>
      </AppShell>
    </Protected>
  );
}
