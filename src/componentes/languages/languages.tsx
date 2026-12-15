import { use, useState } from "react";
import type { Ilanguages, LanguagesProps } from "../../types/languages";

const Languages = ({ languagespromise }: LanguagesProps) => {
  const languages = use(languagespromise);
  const [stack, setStack] = useState<Ilanguages[]>([]);

  const handleAdd = (item: Ilanguages) => {
    setStack([...stack, item]);
  };

  const handleRemove = (id: number | string) => {
    const remaining = stack.filter((item) => item.id !== id);
    setStack(remaining);
  };

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-14 lg:px-20 py-8">
      <h2 className="text-3xl font-bold">
        Explore the <span className="text-pink-600">Technologies</span>
      </h2>
      <p className="text-gray-500 mb-6">
        Pick one technology per category to build your ideal stack.
      </p>

      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-3 grid grid-cols-3 gap-6">
          {languages.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 shadow-sm p-4 rounded-2xl bg-white"
            >
              <div className="flex justify-between mb-3">
                <img src={item.logo} alt={item.name} className="w-8 h-8" />
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  {item.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold">{item.name}</h3>
              <p className="text-sm text-gray-500 my-2">{item.description}</p>

              <div className="flex justify-between text-xs text-gray-500 mb-4">
                <span>
                  {item.category} • {item.level}
                </span>
                <span>★ {item.rating}</span>
              </div>

              <button
                onClick={() => handleAdd(item)}
                className="w-full bg-black text-white py-2 rounded-lg"
              >
                Add to Stack
              </button>
            </div>
          ))}
        </div>

        <div className="border border-gray-200 shadow-sm p-4 rounded-2xl bg-white">
          <h3 className="text-lg font-bold">Your Stack</h3>
          <p className="text-sm text-gray-500 mb-4">
            {stack.length} Technology Selected
          </p>

          {stack.map((tech) => (
            <div
              key={tech.id}
              className="flex justify-between items-center border border-gray-200 p-2 rounded-lg mb-2"
            >
              <div>
                <p className="font-semibold text-sm">{tech.name}</p>
                <p className="text-xs text-gray-400">{tech.category}</p>
              </div>
              <button
                onClick={() => handleRemove(tech.id)}
                className="text-red-500 font-bold"
              >
                ×
              </button>
            </div>
          ))}

          {stack.length > 0 && (
            <button
              onClick={() => setStack([])}
              className="w-full border border-red-400 text-red-500 py-1.5 rounded-lg mt-3"
            >
              Remove All
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Languages;


