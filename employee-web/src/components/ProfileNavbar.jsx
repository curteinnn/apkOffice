import { useState } from "react";
import Logo from "../assets/logo.png";
import ChangePasswordModal from "./changePasswordModal";

export default function ProfileNavbar({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-40 flex h-16 w-full items-center justify-between bg-white px-4 shadow-md sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Buka menu profil"
            aria-expanded={isOpen}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg text-blue-950 transition hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <span className="h-0.5 w-5 rounded bg-current" />
            <span className="h-0.5 w-5 rounded bg-current" />
            <span className="h-0.5 w-5 rounded bg-current" />
          </button>
          <span className="text-lg font-bold tracking-wide text-blue-950">MYIN</span>
        </div>
        <img
          src={Logo}
          alt="Logo MYIN"
          className="h-9 max-w-[36vw] w-auto object-contain sm:h-11 sm:max-w-40"
        />
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Tutup menu profil"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 h-full w-full bg-slate-950/45"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-name"
            className="absolute inset-y-0 left-0 flex w-[min(18rem,82vw)] flex-col overflow-y-auto bg-white p-5 shadow-2xl sm:w-[22rem] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="profile-name" className="text-2xl font-bold text-gray-900">
                Profile
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup profil"
                className="rounded-lg px-3 py-1 text-2xl leading-none text-gray-500 hover:bg-gray-100"
              >
                &times;
              </button>
            </div>

            <hr className="my-4 border-gray-200" />

            <dl className="divide-y divide-gray-100">
              <div className="py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Nama</dt>
                <dd className="mt-1 break-words text-sm font-medium text-gray-900">{user?.namaLengkap || "-"}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">ID</dt>
                <dd className="mt-1 break-words text-sm font-medium text-gray-900">{user?.id ?? "-"}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Email</dt>
                <dd className="mt-1 break-words text-sm font-medium text-gray-900">{user?.email || "-"}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Jabatan</dt>
                <dd className="mt-1 break-words text-sm font-medium text-gray-900">{user?.jabatan || "-"}</dd>
              </div>
            </dl>

            <div className="mt-auto space-y-3 pt-5">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setShowPasswordModal(true);
                }}
                className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Ubah Password
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="w-full rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {showPasswordModal && (
        <ChangePasswordModal onClose={() => setShowPasswordModal(false)} />
      )}
    </>
  );
}
