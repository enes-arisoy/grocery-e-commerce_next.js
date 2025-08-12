"use client";
import { FC } from "react";
import { CiSearch } from "react-icons/ci";
const SearchForm: FC = () => {
  return (
    <div>
      <form
        onSubmit={() => {}}
        className="flex gap-2 mx-3 py-2 px-4 rounded-full border border-zinc-300"
      >
        <button type="submit" className="text-xl text-zinc-700">
          <CiSearch />
        </button>
        <input
          type="text"
          placeholder="Search.."
          className="outline-none text-zinc-800 w-full cursor-pointer"
        />
      </form>
    </div>
  );
};

export default SearchForm;
