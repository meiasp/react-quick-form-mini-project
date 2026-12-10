import { useState } from "react";
import TextField from "./TextField";

const initialFormData = { username: "", email: "", movie: "", comment: "" };

function SurveyForm() {
  // v กล่องความจำไว้จดข้อมุลตอนผู้ใช้พิมพ์ โดยใช้ initialFormData เป็นค่าเริ่มต้น
  const [formData, setFormData] = useState(initialFormData);

  // v ฟังชั่นทุกครั้งที่มีคนพิมพ์ให้รายงานว่าเกิดอะไรขึ้น
  function handleChange(event) {
    // v ช่อง name มีคนพิมพ์ value อะไรอยู่
    const { name, value } = event.target;
    // v คัดลอก field ทั้วก้อนมา แล้วเปลี่ยนแค่อันที่กำลังแก้อยุ่
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <form noValidate className="flex flex-col gap-4">
      <TextField
        label="ชื่อ"
        id="username-input"
        name="username"
        value={formData.username}
        onChange={handleChange}
      />
      <TextField
        label="อีเมล"
        id="email-input"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />

      {/* เอาไว้ดู state ชั่วคราว เสร็จแล้วค่อยลบ */}
      <pre className="text-xs">{JSON.stringify(formData, null, 2)}</pre>
    </form>
  );
}

export default SurveyForm;