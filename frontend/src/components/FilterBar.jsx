function FilterBar({
  filter,
  setFilter,
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="bg-zinc-950/70 border border-white/10 p-3 rounded-lg mb-5 flex flex-col gap-3 shadow-2xl shadow-black/20 backdrop-blur sm:flex-row sm:items-center">
      <button
        onClick={() => setFilter("all")}
        className={
          filter === "all"
            ? "bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md font-semibold shadow-sm shadow-cyan-500/20"
            : "px-4 py-2 rounded-md border border-white/10 text-zinc-300 hover:bg-white/10"
        }
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={
          filter === "active"
            ? "bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md font-semibold shadow-sm shadow-cyan-500/20"
            : "px-4 py-2 rounded-md border border-white/10 text-zinc-300 hover:bg-white/10"
        }
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={
          filter === "completed"
            ? "bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md font-semibold shadow-sm shadow-cyan-500/20"
            : "px-4 py-2 rounded-md border border-white/10 text-zinc-300 hover:bg-white/10"
        }
      >
        Completed
      </button>

      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        className="w-full sm:ml-auto sm:w-72 border border-white/10 bg-zinc-950/80 text-zinc-100 placeholder:text-zinc-500 px-4 py-2 rounded-md outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
      />
    </div>
  );
}

export default FilterBar;
