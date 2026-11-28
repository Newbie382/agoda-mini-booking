import { useEffect, useState } from 'react';
import axios from 'axios';

// กำหนด Type ของข้อมูลที่รับมาจาก BFF
interface HotelViewModel {
  id: number;
  name: string;
  city: string;
  pricePerNight: number;
  totalPriceWithTax: number;
  rating: number;
  availableRooms: number;
  isSoldOut: boolean;
  badge: string;
}

function App() {
  const [hotels, setHotels] = useState<HotelViewModel[]>([]);
  const [searchCity, setSearchCity] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchHotels = async (city = '') => {
    setLoading(true);
    try {
      const res = await axios.get<HotelViewModel[]>('http://localhost:4000/bff/hotels', {
        params: { city }
      });
      setHotels(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleBook = async (id: number) => {
    try {
      const res = await axios.post(`http://localhost:4000/bff/hotels/${id}/book`);
      alert(res.data.message);
      fetchHotels(searchCity); // โหลดข้อมูลใหม่เพื่ออัปเดตจำนวนห้อง
    } catch (err: any) {
      alert(err.response?.data?.message || 'จองไม่สำเร็จ');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Agoda Mini Booking (Demo)</h1>

      {/* ช่องค้นหา */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="ค้นหาเมือง เช่น Bangkok, Phuket..."
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          style={{ padding: '8px', flex: 1 }}
        />
        <button onClick={() => fetchHotels(searchCity)} style={{ padding: '8px 16px' }}>
          ค้นหา
        </button>
      </div>

      {/* รายการโรงแรม */}
      {loading ? (
        <p>กำลังโหลดข้อมูล...</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {hotels.map((hotel) => (
            <div key={hotel.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{hotel.name} <span style={{ fontSize: '12px', background: '#e0f2fe', padding: '2px 6px', borderRadius: '4px' }}>{hotel.badge}</span></h3>
                <strong>คะแนน: {hotel.rating}/10</strong>
              </div>
              <p style={{ color: '#666' }}>เมือง: {hotel.city} | ห้องว่าง: {hotel.availableRooms} ห้อง</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '18px', fontWeight: 'bold' }}>฿{hotel.totalPriceWithTax.toLocaleString()}</span>
                  <span style={{ fontSize: '12px', color: '#888' }}> (รวมภาษีแล้ว)</span>
                </div>
                <button
                  disabled={hotel.isSoldOut}
                  onClick={() => handleBook(hotel.id)}
                  style={{
                    padding: '8px 16px',
                    background: hotel.isSoldOut ? '#ccc' : '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: hotel.isSoldOut ? 'not-allowed' : 'pointer'
                  }}
                >
                  {hotel.isSoldOut ? 'ห้องเต็ม' : 'จองเลย'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;