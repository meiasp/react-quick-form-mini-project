import { useState } from "react";
import SurveyForm from "./component/SurveyForm"
import SurveySummary from "./component/SurveySummary";

function App() {
  const [submittedData, setSubmittedData] = useState(null)
  function handleSubmitSuccess(data) {
    setSubmittedData(data)
  }

  function handleRestart() {
    setSubmittedData(null);
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold">แบบสำรวจภาพยนตร์ที่คุณชอบ</h1>
          {submittedData ? (
            <SurveySummary data={submittedData} onRestart={handleRestart} />   // ← ③ แทน <pre>
              ) : (
            <SurveyForm onSubmitSuccess={handleSubmitSuccess} />
          )}
      </div>
    </main>
  )
}

export default App;