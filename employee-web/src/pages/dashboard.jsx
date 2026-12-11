import { useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { animationDashboard } from "../animations/animationDashboard";
import ProfileNavbar from "../components/ProfileNavbar";
import useAttendance from "../hooks/useAttendance";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user") || "null");

  const {
    isCheckedIn,
    isCheckedOut,
    handleCheckIn,
    handleCheckOut,
    checkoutWarning,
    closeCheckoutWarning,
  } = useAttendance();

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/", { replace: true });
  };

  useGSAP(() => {
    animationDashboard();
  });

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-400 to-white px-4 pb-4 pt-20 sm:px-8 sm:pb-8 sm:pt-24">
      <ProfileNavbar user={user} onLogout={handleLogout} />
      <section className="card-dashboard mx-auto mt-5 w-full max-w-5xl py-3">
        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-4">
          <div className="flex min-w-0 min-h-32 flex-col items-start justify-between gap-3 rounded-xl bg-white p-3 sm:min-h-20 sm:flex-row sm:items-center sm:p-5">
            <div>
              <p className="text-sm font-medium text-blue-950 sm:text-base">
                Absen Masuk
              </p>
              <p className="mt-1 text-[10px] leading-tight text-gray-500 sm:text-xs">
                {isCheckedIn ? "Sudah absen hari ini" : "Belum absen"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCheckIn}
              disabled={isCheckedIn}
              className={`w-full rounded-lg px-2 py-2 text-xs text-white transition sm:w-auto sm:px-5 sm:text-sm ${
                isCheckedIn
                  ? "cursor-not-allowed bg-green-500"
                  : "cursor-pointer bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {isCheckedIn ? "Sudah Check In" : "Check In"}
            </button>
          </div>

          <div className="flex min-w-0 min-h-32 flex-col items-start justify-between gap-3 rounded-xl bg-white p-3 sm:min-h-20 sm:flex-row sm:items-center sm:p-5">
            <div>
              <p className="text-sm font-medium text-blue-950 sm:text-base">
                Absen Keluar
              </p>
              <p className="mt-1 text-[10px] leading-tight text-gray-500 sm:text-xs">
                {isCheckedOut
                  ? "Sudah absen keluar"
                  : isCheckedIn
                    ? "Belum absen keluar"
                    : "Check In terlebih dahulu"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCheckOut}
              disabled={!isCheckedIn || isCheckedOut}
              className={`w-full rounded-lg px-2 py-2 text-xs text-white transition sm:w-auto sm:px-4 sm:text-sm ${
                !isCheckedIn || isCheckedOut
                  ? "cursor-not-allowed bg-gray-400"
                  : "cursor-pointer bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {isCheckedOut ? "Sudah Check Out" : "Check Out"}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate("/list-tugas")}
            className="card-dashboard flex min-h-40 flex-col items-center justify-center rounded-xl bg-blue-200 p-6 text-center transition hover:bg-blue-300"
          >
            <div className="flex items-center gap-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 shrink-0 text-blue-700"
              >
                <rect width="8" height="4" x="8" y="2" rx="1" />
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
              </svg>
              <h2 className="text-left text-lg font-semibold text-blue-950">
                Daftar Tugas
              </h2>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate("/riwayatAbsensi")}
            className="card-dashboard flex min-h-40 flex-col items-center justify-center rounded-xl bg-blue-200 p-6 text-center transition hover:bg-blue-300"
          >
            <div className="flex items-center gap-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 shrink-0 text-blue-700"
              >
                <path d="M8 2v4M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18m-12 6 2 2 4-4" />
              </svg>
              <h2 className="text-left text-lg font-semibold text-blue-950">
                Riwayat Absensi
              </h2>
            </div>
          </button>
        </div>
      </section>
      {checkoutWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="checkout-warning-title"
            className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7 text-amber-700"
              >
                <path d="m10.29 3.86-8.47 14.66A2 2 0 0 0 3.53 21h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
            </div>
            <h2
              id="checkout-warning-title"
              className="mt-4 text-xl font-bold text-gray-900"
            >
              Tugas Belum Selesai
            </h2>
            <p className="mt-2 break-words text-sm leading-relaxed text-gray-600">
              {checkoutWarning}
            </p>
            <button
              type="button"
              onClick={closeCheckoutWarning}
              className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
