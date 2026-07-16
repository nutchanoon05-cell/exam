import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, Layout } from 'antd';
import { HomeOutlined, CalculatorOutlined, CloudDownloadOutlined } from '@ant-design/icons';

// นำเข้าหน้า Pages (เช็คชื่อไฟล์ FetchApi ให้ตรงนะครับ)
import Home from './pages/Home';
import Calculate from './pages/Calculate';
import FetchApi from './pages/FetchApi';
import NotFound from './pages/NotFound';

const { Header, Content } = Layout;

// Navbar Component สำหรับนำไปแสดงผล (ข้อ 4)
const Navbar = () => {
  const location = useLocation();
  const items = [
    { key: '/', icon: <HomeOutlined />, label: <Link to="/">Home</Link> },
    { key: '/calculate', icon: <CalculatorOutlined />, label: <Link to="/calculate">Calculate</Link> },
    { key: '/fetch', icon: <CloudDownloadOutlined />, label: <Link to="/fetch">Fetch API</Link> },
  ];

  return (
    <Header style={{ background: '#fff', display: 'flex', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ fontWeight: 'bold', fontSize: '16px', marginRight: '30px', color: '#1677ff' }}>Discount App</div>
      <Menu mode="horizontal" selectedKeys={[location.pathname]} items={items} style={{ flex: 1, borderBottom: 'none' }} />
    </Header>
  );
};

function App() {
  // ข้อ 3: สร้าง State ทั้ง 3 ตัว
  const [originalPrice, setOriginalPrice] = useState(0); 
  const [discount, setDiscount] = useState(0);           
  const [result, setResult] = useState(0);               

  return (
    <Router>
      <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
        <Navbar />
        {/* ข้อ 11: ใช้ Layout และการขยายของ Content ช่วยให้เว็บเป็น Responsive */}
        <Content style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* ข้อ 6: ส่ง State และฟังก์ชันแก้ไข State ไปยังไฟล์ Calculate.jsx */}
            <Route 
              path="/calculate" 
              element={
                <Calculate 
                  originalPrice={originalPrice} 
                  setOriginalPrice={setOriginalPrice}
                  discount={discount} 
                  setDiscount={setDiscount}
                  result={result} 
                  setResult={setResult}
                />
              } 
            />
            
            <Route path="/fetch" element={<FetchApi />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
}

export default App;