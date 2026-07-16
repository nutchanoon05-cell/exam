import React from 'react';
export default function Home() {
  return <div>หน้าแรก (Home)</div>;
}
import React from 'react';
import { Card, Typography, Divider } from 'antd';
import { BlockMath } from '@nteract/react-katex'; // หรือ 'react-katex' ตามที่คุณติดตั้ง
import 'katex/dist/katex.min.css';

const { Title, Text } = Typography;

export default function Home() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Card 
        style={{ 
          width: '100%', 
          maxWidth: 600, 
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)', 
          borderRadius: '12px',
          padding: '20px'
        }}
      >
        {/* หัวข้อหลัก */}
        <Title level={2} style={{ textAlign: 'center', color: '#1677ff', marginBottom: '10px' }}>
          การคำนวณราคาหลังจากหักส่วนลด
        </Title>
        
        <Divider />

        {/* ส่วนแสดงสูตร */}
        <div style={{ textAlign: 'center', margin: '30px 0' }}>
          <Text type="secondary" style={{ fontSize: '16px', display: 'block', marginBottom: '15px' }}>
            สูตรมีดังนี้
          </Text>
          
          {/* ใช้ KaTeX วาดสูตรสมการคณิตศาสตร์แบบมีเศษส่วน */}
          <div style={{ background: '#fafafa', padding: '20px', borderRadius: '8px', border: '1px solid #f0f0f0' }}>
            <BlockMath math="\text{ราคาหลังหักส่วนลด} = \text{ราคาเดิม} \times \left( 1 - \frac{\text{ส่วนลด}}{100} \right)" />
          </div>
        </div>

        <Divider />
        
        <p style={{ textAlign: 'center', color: '#8c8c8c' }}>
          💡 คุณสามารถไปยังเมนู "คำนวณส่วนลด" บน Navbar เพื่อเริ่มต้นใช้งานได้ทันที
        </p>
      </Card>
    </div>
  );
}