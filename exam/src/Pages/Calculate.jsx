import React from 'react';
export default function Calculate() {
  return <div>หน้าคำนวณราคาหลังหักส่วนลด (Calculate)</div>;
}
import React from 'react';
import { Card, InputNumber, Row, Col, Typography } from 'antd';

const { Title, Text } = Typography;

export default function Calculate({ 
  originalPrice, 
  setOriginalPrice, 
  discount, 
  setDiscount, 
  result, 
  setResult 
}) {

  // ข้อ 8: ฟังก์ชันคำนวณราคาหลังหักส่วนลดเมื่อเกิดการเปลี่ยนแปลงค่า
  const calculateDiscount = (price, disc) => {
    const p = price || 0;
    const d = disc || 0;
    const finalPrice = p * (1 - d / 100);
    setResult(finalPrice);
  };

  return (
    <Card style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <Title level={4}>Calculate Price After Discount</Title>
      
      {/* ข้อ 7 & 11: จัดฟอร์มแบบสองฝั่งซ้ายขวาด้วย Row และ Col ของ Ant Design รองรับ Responsive */}
      <Row gutter={[16, 16]} style={{ marginTop: '20px' }}>
        <Col xs={24} sm={12}>
          <Text strong>Original Price</Text>
          <InputNumber 
            placeholder="originalPrice (ราคาเดิม)" 
            style={{ width: '100%', marginTop: '8px' }} 
            value={originalPrice === 0 ? null : originalPrice} 
            onChange={(value) => {
              setOriginalPrice(value || 0);
              calculateDiscount(value || 0, discount);
            }}
          />
        </Col>
        
        <Col xs={24} sm={12}>
          <Text strong>Discount Percentage</Text>
          <InputNumber 
            placeholder="discount (ส่วนลด)" 
            style={{ width: '100%', marginTop: '8px' }} 
            value={discount === 0 ? null : discount} 
            onChange={(value) => {
              setDiscount(value || 0);
              calculateDiscount(originalPrice, value || 0);
            }}
          />
        </Col>
      </Row>

      <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #f0f0f0' }}>
        <Text style={{ fontSize: '16px' }}>
          Price After Discount (result): <strong style={{ color: '#52c41a', fontSize: '20px' }}>{result.toFixed(2)}</strong>
        </Text>
      </div>
    </Card>
  );
}