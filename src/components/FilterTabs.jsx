const categories = [
  "All",
  "Residential",
  "Interior",
  "Commercial",
];

export default function FilterTabs({
  selected,
  setSelected,
}) {
  return (
    <div className="flex flex-wrap gap-4 mb-14">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelected(category)}
          className={`
            px-6
            py-3
            rounded-full
            text-sm
            font-medium
            border
            transition-all
            duration-300
            ${
              selected === category
                ? "bg-black text-white border-black"
                : "bg-white text-gray-700 border-gray-300 hover:bg-black hover:text-white hover:border-black"
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
}