interface FilterSectionProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedPricing: string[];
  onPricingChange: (pricing: string[]) => void;
}

export default function FilterSection({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedPricing,
  onPricingChange,
}: FilterSectionProps) {
  const pricingOptions = ['Free', 'Freemium', 'Paid'];

  const togglePricing = (pricing: string) => {
    if (selectedPricing.includes(pricing)) {
      onPricingChange(selectedPricing.filter((p) => p !== pricing));
    } else {
      onPricingChange([...selectedPricing, pricing]);
    }
  };

  return (
    <div className="mb-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          카테고리
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          가격 정책
        </h3>
        <div className="flex flex-wrap gap-2">
          {pricingOptions.map((pricing) => (
            <button
              key={pricing}
              onClick={() => togglePricing(pricing)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedPricing.includes(pricing)
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {pricing}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
