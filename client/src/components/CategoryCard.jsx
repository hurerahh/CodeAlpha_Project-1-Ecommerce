
function CategoryCard({ category, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(category.name)}
      className="group relative w-full overflow-hidden rounded-xl text-left cursor-pointer"
    >
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
      />

      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition">
        <h3 className="text-white text-2xl font-bold">
          {category.name}
        </h3>
      </div>
    </button>
  );
}

export default CategoryCard;
