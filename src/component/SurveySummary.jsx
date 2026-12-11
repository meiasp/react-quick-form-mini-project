function SummaryItem({ label, value }) {
    return (
      <div className="rounded-md bg-gray-50 p-3">
        <dt className="text-sm text-gray-500">{label}</dt>
        <dd className="font-medium">{value}</dd>
      </div>
    );
  }
  
  function SurveySummary({ data, onRestart }) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-green-600">ส่งแบบสำรวจเรียบร้อย 🎉</h2>
  
        <dl className="flex flex-col gap-3">
          <SummaryItem label="ชื่อ" value={data.username} />
          <SummaryItem label="อีเมล" value={data.email} />
          <SummaryItem label="ภาพยนตร์ที่เลือก" value={data.movie} />
          {data.comment && <SummaryItem label="ความคิดเห็น" value={data.comment} />}
        </dl>
  
        <button
          type="button"
          onClick={onRestart}
          className="mt-2 w-full cursor-pointer rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
        >
          เริ่มทำแบบสำรวจใหม่
        </button>
      </section>
    );
  }
  
  export default SurveySummary;