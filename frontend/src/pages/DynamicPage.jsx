import React from "react";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Pagination from "src/components/Pagination";

const ITEMS_PER_PAGE = 20;

const DynamicPage = () => {

  const [filters, setFilters] = useState({
    genres: [],
    rating: null,
    minYear: "",
    maxYear: "",
    languages: [],
    type: null,
  });

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("popularity");

  const [page, setPage] = useState(1);

  // -------------------------
  // FETCH
  // -------------------------

  const { data, isPending } = useQuery({
    // queryKey: ["movies"],
    // queryFn: getMovies,
    // staleTime: 30 * 60 * 1000,
  });


  // -------------------------
  // FILTER
  // -------------------------

  const filteredMovies = useMemo(() => {

    if (!data?.data) {
      return [];
    }

    return data?.data?.filter((movie) => {

      if (
        search &&
        !movie?.title
          ?.toLowerCase()
          .includes(search.toLowerCase())
      ) {
        return false;
      }

      if (
        filters?.genres?.length &&
        !filters.genres.some((genre) =>
          movie?.genres?.includes(genre)
        )
      ) {
        return false;
      }

      if (
        filters?.rating &&
        movie?.rating < filters.rating
      ) {
        return false;
      }

      if (
        filters?.minYear &&
        movie.year < Number(filters.minYear)
      ) {
        return false;
      }

      if (
        filters?.maxYear &&
        movie.year > Number(filters.maxYear)
      ) {
        return false;
      }

      if (
        filters?.languages.length &&
        !filters?.languages.includes(movie.language)
      ) {
        return false;
      }

      if (
        filters?.type &&
        movie.type !== filters.type
      ) {
        return false;
      }

      return true;
    });

  }, [data, filters, search]);


  // -------------------------
  // SORT
  // -------------------------

  const sortedMovies = useMemo(() => {

    const movies = [...filteredMovies];

    switch (sort) {

      case "rating":
        return movies.sort(
          (a, b) => b.rating - a.rating
        );

      case "newest":
        return movies.sort(
          (a, b) => b.year - a.year
        );

      case "oldest":
        return movies.sort(
          (a, b) => a.year - b.year
        );

      case "title":
        return movies.sort(
          (a, b) =>
            a.title.localeCompare(b.title)
        );

      case "popularity":
      default:
        return movies.sort(
          (a, b) =>
            b.popularity - a.popularity
        );
    }

  }, [filteredMovies, sort]);


  // -------------------------
  // PAGINATION
  // -------------------------

  const totalPages = Math.ceil(
    sortedMovies.length / ITEMS_PER_PAGE
  );

  const currentMovies = useMemo(() => {

    const startIndex =
      (page - 1) * ITEMS_PER_PAGE;

    return sortedMovies.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

  }, [sortedMovies, page]);


  // -------------------------
  // RESET PAGE
  // -------------------------

  useEffect(() => {
    setPage(1);
  }, [filters, search, sort]);


  if (isPending) {
    return <div>Loading...</div>;
  }


  return (
    <div className="flex gap-6">

      {/* FILTER SIDEBAR */}

      <div>
      filters
      </div>


      {/* CONTENT */}

      <main className="flex-1">

        {/* SEARCH */}

        <input
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search movies..."
          className="mb-5 w-full rounded bg-dark-3 p-3"
        />


        {/* TOP BAR */}

        <div className="mb-5 flex items-center justify-between">

          <p>
            {sortedMovies.length} results
          </p>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value)
            }
          >
            <option value="popularity">
              Popularity
            </option>

            <option value="rating">
              Rating
            </option>

            <option value="newest">
              Newest
            </option>

            <option value="oldest">
              Oldest
            </option>

            <option value="title">
              Title
            </option>
          </select>

        </div>


        {/* MOVIES */}

        <div className="grid grid-cols-4 gap-5">

          {currentMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}

        </div>


        {/* PAGINATION */}

        <Pagination
          page={page}
          totalPages={totalPages}
          setPage={setPage}
        />

      </main>

    </div>
  );
};

export default DynamicPage;