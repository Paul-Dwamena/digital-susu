// AuthLayout.tsx
const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">

      <div className="w-full md:w-1/2  flex items-center justify-center md:justify-start p-6 md:p-16 flex-1">
  <div className="w-full  md:w-2/3">
    {children}
  </div>
</div>


      {/* RIGHT SIDE - IMAGE */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://transcode-v2.app.engoo.com/image/fetch/f_auto,c_lfill,w_300,dpr_3/https://assets.app.engoo.com/organizations/5d2656f1-9162-461d-88c7-b2505623d8cb/images/44cGqPcopUtK7TmU5X1igJ.jpeg"
          alt="Digital Susu"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-end justify-center p-8 md:p-16">
          <div className="text-white max-w-sm md:max-w-md text-left">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Digital Susu
            </h1>
            <p className="text-base md:text-lg opacity-90 leading-relaxed">
              Save daily. Grow together. Access credit with confidence.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AuthLayout;
