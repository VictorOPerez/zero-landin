export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Main purple orb */}
      <div
        className="absolute -top-40 left-1/4 h-[700px] w-[700px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle at center, #6d3bff 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'aurora-drift 18s ease-in-out infinite',
        }}
      />
      {/* Cyan orb */}
      <div
        className="absolute top-1/3 right-0 h-[500px] w-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle at center, #22d3ff 0%, transparent 70%)',
          filter: 'blur(100px)',
          animation: 'aurora-drift 22s ease-in-out infinite reverse',
        }}
      />
      {/* Deep purple bottom */}
      <div
        className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full opacity-15"
        style={{
          background: 'radial-gradient(ellipse at center, #4b1fd6 0%, transparent 70%)',
          filter: 'blur(120px)',
        }}
      />
    </div>
  );
}
