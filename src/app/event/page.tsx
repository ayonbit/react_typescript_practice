"use client";

const page = () => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    console.log("Input changed: ", e.target.value);
  };
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log("Search button clicked");
  };

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.preventDefault();
    console.log(`Delete button clicked for item with id: ${id}`);
  };

  return (
    <div className="flex flex-col gap-5 p-4">
      <form className="flex flex-row gap-2">
        <input
          onChange={handleChange}
          type="text"
          placeholder="Search Anything..."
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-xl flex-grow transition-all duration-200 "
        />
        <button
          onClick={handleClick}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-200"
        >
          Search
        </button>
      </form>
      <form className="post">
        <h1 className="text-xl font-semibold">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quas, sit.
        </h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi
          minus accusamus porro molestiae distinctio eum repudiandae,
          architecto, ut, blanditiis vel pariatur. Repudiandae cumque incidunt
          obcaecati quae in ratione unde aliquid! Necessitatibus id, nulla ullam
          cumque et eum labore accusantium omnis dignissimos tempore laudantium
          voluptatibus, reiciendis debitis! Sit odio unde debitis, assumenda
          doloremque nulla cupiditate, accusamus illum ipsam blanditiis, dolorem
          inventore? Assumenda sunt explicabo iste earum, dicta sit ad ratione
          atque laboriosam commodi voluptates similique vel eaque, natus
        </p>
        <button
          onClick={(e) => handleDelete(e, 1)}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-200"
        >
          Delete
        </button>
      </form>
      <form className="post">
        <h1 className="text-xl font-semibold">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quas, sit.
        </h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi
          minus accusamus porro molestiae distinctio eum repudiandae,
          architecto, ut, blanditiis vel pariatur. Repudiandae cumque incidunt
          obcaecati quae in ratione unde aliquid! Necessitatibus id, nulla ullam
          cumque et eum labore accusantium omnis dignissimos tempore laudantium
          voluptatibus, reiciendis debitis! Sit odio unde debitis, assumenda
          doloremque nulla cupiditate, accusamus illum ipsam blanditiis, dolorem
          inventore? Assumenda sunt explicabo iste earum, dicta sit ad ratione
          atque laboriosam commodi voluptates similique vel eaque, natus
          aliquid. Modi, molestias? A odio totam tempora beatae amet atque earum
          nobis excepturi? Facere, nemo incidu
        </p>
        <button
          onClick={(e) => handleDelete(e, 2)}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-200"
        >
          Delete
        </button>
      </form>
    </div>
  );
};

export default page;
