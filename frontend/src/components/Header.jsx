function Header({Addtasks}) {
  return (
    <>
    {
      Addtasks && (
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-8">

      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-normal">
          Here's what is on your plate today.
        </h1>
      </div>

      <button onClick={Addtasks}
        className="inline-flex items-center justify-center bg-cyan-400 text-zinc-950 px-5 py-2.5 rounded-lg font-semibold shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-zinc-950"
      >
        + Add Task
      </button>

    </div>
      )
    }
    </>
  );
}

export default Header;
