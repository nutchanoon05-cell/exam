
import React from 'react';
export default function Fetch() {
  return <div>หน้าดึงข้อมูลภายนอก (Fetch API)</div>;
}
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Spin } from 'antd';

const { Meta } = Card;

export default function FetchApi() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div>
      {/* ข้อ 9 & 11: ใช้ Row-Col แบ่งเป็น 4 คอลัมน์บนจอใหญ่ (lg={6}) */}
      <Row gutter={[16, 16]}>
        {products.map((item) => (
          <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
            <Card
              hoverable
              cover={
                <img 
                  alt={item.title} 
                  src={item.image} 
                  style={{ height: '200px', objectFit: 'contain', padding: '10px' }} 
                />
              }
            >
              <Meta 
                title={item.title} 
                description={<strong style={{ color: '#f5222d' }}>฿{(item.price * 35).toFixed(0)}</strong>} 
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}