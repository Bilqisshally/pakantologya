const CameraStream = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-xl font-bold mb-4">Live Stream ESP32-CAM</h2>
      <img
        src="http://192.168.1.50:81/stream" // ganti dengan IP ESP32-CAM kamu
        alt="ESP32-CAM Stream"
        className="rounded-lg shadow-md border"
      />
    </div>
  );
};

export default CameraStream;
