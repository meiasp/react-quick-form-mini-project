import { useState } from "react";
import TextField from "./TextField";
import { movies } from "../data/movies"
import MovieList from "./MovieList";
import { validateForm } from "../utils/validateForm";

const initialFormData = { username: "", email: "", movie: "", comment: "" };

function SurveyForm({onSubmitSuccess}) {
  // v กล่องความจำไว้จดข้อมุลตอนผู้ใช้พิมพ์ โดยใช้ initialFormData เป็นค่าเริ่มต้น
  const [formData, setFormData] = useState(initialFormData);

  // v ฟังชั่นทุกครั้งที่มีคนทำ event ให้รายงานว่าเกิดอะไรขึ้น
  function handleChange(event) {
    // v ช่อง name มีคนพิมพ์ value อะไรอยู่
    const { name, value } = event.target;
    // v คัดลอก field ทั้วก้อนมา แล้วเปลี่ยนแค่อันที่กำลังแก้อยุ่
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleReset() {
    setFormData(initialFormData);
    setError({});
  }

  const [error, setError] = useState({});

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validateForm(formData);
    setError((newErrors))
    if(Object.keys(newErrors).length === 0){
      onSubmitSuccess(formData);
    }
  }

  return (
    <>
    <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <TextField
        label="ชื่อ"
        id="username-input"
        name="username"
        value={formData.username}
        onChange={handleChange}
        error={error.username}
      />
      <TextField
        label="อีเมล"
        id="email-input"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={error.email}
      />
      <MovieList
        movies={movies}
        selectedMovie={formData.movie}
        onChange={handleChange}
        error={error.movie}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor="comment-input" className="font-medium">
          ความคิดเห็น (ไม่บังคับ)
        </label>
        <textarea
          id="comment-input"
          name="comment"
          rows={4}
          value={formData.comment}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2"
        />
      </div>
      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 cursor-pointer rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-[0.98]"
        >
        รีเซ็ต
        </button>
        <button
          type="submit"
          className="flex-1 cursor-pointer rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
        >
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
    </>
  );
}

export default SurveyForm;