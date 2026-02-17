// Modal.tsx
export default function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 sm:px-0">
      <div className="bg-white rounded-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-4xl relative flex flex-col max-h-[90vh]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        {/* Scrollable content */}
        <div className="p-4 sm:p-6 overflow-y-auto overflow-x-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
