import { ToastContainer } from "react-toastify";
import { useFetchAppointments } from "./components/calendar/api/useFetchAppointments.ts";
import { WeekGrid } from "./components/calendar/WeekGrid.tsx";

function App() {
  const { appointments, isLoading } = useFetchAppointments();

  return (
    <>
      {isLoading && <>Loading...</>}
      {!isLoading && appointments.length > 0 && (
        <WeekGrid
          currentDate={new Date(appointments[0].date)}
          events={appointments}
        />
      )}
      <ToastContainer />
    </>
  );
}

export default App;
