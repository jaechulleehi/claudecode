'use client';

import { useState, useMemo } from 'react';
import { aiTools, categories } from '@/data/ai-tools';
import SearchBar from '@/components/SearchBar';
import FilterSection from '@/components/FilterSection';
import ToolCard from '@/components/ToolCard';
import Header from '@/components/Header';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [selectedPricing, setSelectedPricing] = useState<string[]>([]);

  const filteredTools = useMemo(() => {
    return aiTools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === '전체' || tool.category === selectedCategory;

      const matchesPricing =
        selectedPricing.length === 0 || selectedPricing.includes(tool.pricing);

      return matchesSearch && matchesCategory && matchesPricing;
    });
  }, [searchQuery, selectedCategory, selectedPricing]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            AI 도구 가이드
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            최고의 AI 도구를 찾아보세요. 검색하고, 비교하고, 완벽한 도구를 선택하세요.
          </p>
        </div>

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <FilterSection
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPricing={selectedPricing}
          onPricingChange={setSelectedPricing}
        />

        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            {filteredTools.length}개의 AI 도구를 찾았습니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              검색 결과가 없습니다. 다른 검색어를 시도해보세요.
            </p>
          </div>
        )}
      </main>

      <footer className="bg-gray-100 dark:bg-gray-900 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>© 2024 AI 도구 가이드. 최고의 AI 도구를 찾는 여정을 함께합니다.</p>
        </div>
      </footer>
    </div>
  );
}
