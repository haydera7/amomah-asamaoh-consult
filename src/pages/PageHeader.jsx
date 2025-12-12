export default function PageHeader({ title, subtitle }) {
  return (
    <div className="relative h-56 bg-gray-900 text-white flex items-center">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold">{title}</h1>
        {subtitle && <p className="text-gray-200 mt-2">{subtitle}</p>}
      </div>
    </div>
  );
}
