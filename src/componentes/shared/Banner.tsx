
import banner from "../../assets/banner-stack.png";

const Banner = () => {
  return (
    <section className="flex items-center justify-between px-16 py-16 bg-white">
      <div>
        <h1 className="text-5xl font-bold text-gray-900">
          Build Your Ideal <br />
          <span className="text-pink-600">Development Stack</span>
        </h1>

        <p className="mt-4 text-gray-600">
          Explore frontend, backend, database, and tooling options, compare them
          side by side, and put together the stack that fits your next project.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="px-5 py-2.5 rounded-lg text-white bg-pink-600">
            Explore Technologies
          </button>

          <button className="px-5 py-2.5 rounded-lg text-gray-700 border border-gray-300">
            Learn More
          </button>
        </div>
      </div>

      <img src={banner} alt="Development Stack" className="w-[450px]" />
    </section>
  );
};

export default Banner;