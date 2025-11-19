const Legend = () => {
  const legendItems = [
    {
      label: 'Available',
      color: 'bg-gray-800',
      border: ''
    },
    {
      label: 'Selected',
      color: 'bg-primary',
      border: ''
    },
    {
      label: 'Occupied',
      color: 'bg-gray-700',
      border: ''
    },
    {
      label: 'Premium',
      color: 'bg-gray-800',
      border: 'border-2 border-purple-500'
    }
  ];

  return (
    <div className="flex justify-center gap-6 py-6 flex-wrap">
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div
            className={`w-6 h-6 rounded ${item.color} ${item.border}`}
          ></div>
          <span className="text-sm text-gray-400">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Legend;
