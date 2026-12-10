import SurveyForm from "./component/SurveyForm"

function App() {
  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold">แบบสำรวจภาพยนตร์ที่คุณชอบ</h1>
        <SurveyForm />
      </div>
    </main>
  )
}

export default App;