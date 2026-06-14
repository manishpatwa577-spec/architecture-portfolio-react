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
    <div className="flex flex-wrap gap-3 mb-12">

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelected(category)}
          className={`
            px-6 py-3 
            rounded-full
            transition

            ${
              selected === category
                ? "bg-black text-white"
                : "border hover:bg-black hover:text-white"
            }
          `}
        >
          {category}
        </button>
      ))}

    </div>
  );
}
