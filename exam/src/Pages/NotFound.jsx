import React from 'react';
export default function NotFound() {
  return <div>ไม่พบหน้านี้ (404 Not Found)</div>;
}
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Result, Typography } from 'antd';

const { Text } = Typography;

export default function NotFound() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    // ตัวนับเวลาถอยหลัง 10 วินาที
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    // ข้อ 10: เมื่อครบ 10 วินาที ให้ redirect ไปยังหน้าแรก (Home)
    const redirect = setTimeout(() => {
      navigate('/');
    }, 10000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [navigate]);

  return (
    <Result
      status="404"
      title="Page not found 404"
      subTitle={
        <Text type="secondary">
          กำลังเปลี่ยนเส้นทางไปหน้าแรกอัตโนมัติภายใน <strong style={{ color: '#ff4d4f' }}>{countdown}</strong> วินาที...
        </Text>
      }
    />
  );
}