import express, { Request, Response } from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
app.use(cors());
app.use(express.json());

const CSHARP_API_URL = 'http://localhost:5153/api/hotels'; // เปลี่ยนเลขพอร์ตให้ตรงกับ C#

// กำหนด Type (เหมือนสร้าง Class/Interface ใน C#)
interface HotelFromCSharp {
  id: number;
  name: string;
  city: string;
  pricePerNight: number;
  rating: number;
  availableRooms: number;
}

// API สำหรับหน้าเว็บ: ดึงข้อมูล + คำนวณภาษี 7% และสถานะห้องพักเพิ่มให้หน้าเว็บพร้อมใช้
app.get('/bff/hotels', async (req: Request, res: Response) => {
  try {
    const city = req.query.city as string | undefined;
    const response = await axios.get<HotelFromCSharp[]>(CSHARP_API_URL, {
      params: { city }
    });

    // แปลงข้อมูล (Data Transformation) ก่อนส่งให้ React
    const formattedHotels = response.data.map((hotel) => ({
      ...hotel,
      totalPriceWithTax: Math.round(hotel.pricePerNight * 1.07),
      isSoldOut: hotel.availableRooms === 0,
      badge: hotel.rating >= 9.0 ? 'Top Rated' : 'Recommended'
    }));

    res.json(formattedHotels);
  } catch (error) {
    res.status(500).json({ message: 'ไม่สามารถเชื่อมต่อกับ C# Backend ได้' });
  }
});

// API สำหรับกดจองห้อง
app.post('/bff/hotels/:id/book', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const response = await axios.post(`${CSHARP_API_URL}/${id}/book`);
    res.json(response.data);
  } catch (error: any) {
    res.status(error.response?.status || 500).json(error.response?.data || { message: 'เกิดข้อผิดพลาด' });
  }
});

app.listen(4000, () => {
  console.log('BFF Server running on http://localhost:4000');
});