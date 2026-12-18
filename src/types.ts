// กำหนดสถานะของอุปกรณ์
// อุปกรณ์สามารถมีได้เพียง 2 สถานะเท่านั้น
export type Status = "available" | "borrowed";

// สร้าง Interface สำหรับกำหนดโครงสร้างข้อมูลอุปกรณ์
export interface Equipment {

  // รหัสอุปกรณ์ เป็นตัวเลข
  id: number;

  // ชื่ออุปกรณ์ เป็นข้อความ
  name: string;

  // สถานะของอุปกรณ์ ใช้ Type Status ที่กำหนดไว้
  status: Status;

  // ชื่อผู้ยืม เป็นข้อความ หรือไม่มีผู้ยืมก็ได้
  borrowedBy?: string;
}