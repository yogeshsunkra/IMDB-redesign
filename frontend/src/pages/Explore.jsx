
import { useQuery } from '@tanstack/react-query';
import React, { useState, useEffect, useMemo , useRef } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { queryData } from 'src/constants/data';
import RatingIcon from 'src/assets/ratingIcon.svg?react';
import Pagination from 'src/components/Pagination';
import Loading from 'src/components/Loading';
import PersonAlt from 'src/assets/personAlt.svg?react';
import MovieAlt from 'src/assets/movieAlt.svg?react';
import LazyComponent from 'src/components/LazyComponent';


const ITEMS_PER_PAGE = 10;

const normalizeSearchValue = (value) => String(value ?? '').trim().toLowerCase();

const formatFilterLabel = (value) => value === 'popularity' ? 'Popularity' : value[0]?.toUpperCase() + value.slice(1);

const Explore = () => {

    const params = useParams();
    const key = params.key;

    const config = useMemo(
        () => queryData.find(item => item.queryKey === key) ?? queryData.find(item => item.aliases?.includes(key)),
        [key]
    );

    const [search, setSearch] = useState("");

    const [sort, setSort] = useState("popularity");

    const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);

    const [page, setPage] = useState(1);


    const {
        data,
        isLoading,
        error
    } = useQuery({

        queryKey: [config?.queryKey],
        queryFn: () => config.api(config?.queryKey),
        enabled: !!config,
        staleTime: 30 * 60 * 1000
    },
    );

    const items = Array.isArray(data?.data) ? data.data : [];

    const [filters, setFilters] = useState({
        genres: [],
        rating: null,
        minYear: "",
        maxYear: "",
        languages: [],
        type: null,
        profession: "",
        bornTodayOnly: false,
    });

    const isPersonData = useMemo(() => {
        if (config?.personData) return true;
        if (!items.length) return false;

        return items.some(item =>
            String(item?.id || '').startsWith('nm') ||
            Number(item?.birthYear) > 0 ||
            Number(item?.birthDay) > 0
        );
    }, [config, items]);

    const availableGenres = useMemo(() => {
        if (isPersonData) return [];

        return [...new Set(
            (items || []).flatMap(movie => movie?.genres || [])
        )].sort((firstGenre, secondGenre) => firstGenre.localeCompare(secondGenre));
    }, [items, isPersonData]);

    const availableProfessions = useMemo(() => {
        if (!isPersonData) return [];

        const professions = (items || []).flatMap((person) => {
            const values = [person?.profession, person?.primaryProfession, person?.jobTitle];
            return values
                .flatMap(value => typeof value === 'string' ? value.split(',') : [])
                .map(value => value.trim())
                .filter(Boolean);
        });

        return [...new Set(professions)].sort((firstProfession, secondProfession) =>
            firstProfession.localeCompare(secondProfession)
        );
    }, [items, isPersonData]);

    const yearRange = useMemo(() => {
        const sourceYears = (items || [])
            .map(item => Number(isPersonData ? item?.birthYear : item?.releaseYear))
            .filter(year => Number.isFinite(year) && year > 0);

        return {
            min: sourceYears.length ? Math.min(...sourceYears) : 1900,
            max: sourceYears.length ? Math.max(...sourceYears) : new Date().getFullYear(),
        };
    }, [items, isPersonData]);

    const toggleGenre = (genre) => {
        setFilters(currentFilters => ({
            ...currentFilters,
            genres: currentFilters.genres?.includes(genre)
                ? currentFilters.genres?.filter(selectedGenre => selectedGenre !== genre)
                : [...currentFilters.genres, genre],
        }));
    };


    // -------------------------
    // FILTER
    // -------------------------

    const filteredItems = useMemo(() => {

        if (!items.length) {
            return [];
        }

        return items.filter((item) => {
            const searchValue = normalizeSearchValue(search);
            const itemName = normalizeSearchValue(
                isPersonData
                    ? item?.name || item?.fullName
                    : item?.title || item?.name || item?.fullName
            );

            if (searchValue && !itemName.includes(searchValue)) {
                return false;
            }

            if (isPersonData) {
                const itemYear = Number(item?.birthYear);

                if (
                    filters?.profession &&
                    ![item?.profession, item?.primaryProfession, item?.jobTitle]
                        .flatMap(value => typeof value === 'string' ? value.split(',') : [])
                        .map(value => value.trim().toLowerCase())
                        .includes(filters.profession.toLowerCase())
                ) {
                    return false;
                }

                if (filters?.bornTodayOnly) {
                    const today = new Date();
                    const matchesBirthday = Number(item?.birthDay) === today.getDate() && Number(item?.birthMonth) === today.getMonth() + 1;
                    if (!matchesBirthday) {
                        return false;
                    }
                }

                if (filters?.minYear && itemYear < Number(filters.minYear)) {
                    return false;
                }

                if (filters?.maxYear && itemYear > Number(filters.maxYear)) {
                    return false;
                }

                return true;
            }

            if (
                filters?.genres?.length &&
                !filters.genres.some((genre) =>
                    item?.genres?.includes(genre)
                )
            ) {
                return false;
            }

            const movieRating = Number(item?.rating);
            const movieYear = Number(item?.releaseYear);

            if (filters?.rating !== null && (!Number.isFinite(movieRating) || movieRating < filters.rating)) {
                return false;
            }

            if (
                filters?.minYear &&
                movieYear < Number(filters?.minYear)
            ) {
                return false;
            }

            if (
                filters?.maxYear &&
                movieYear > Number(filters?.maxYear)
            ) {
                return false;
            }

            if (
                filters?.languages?.length &&
                !filters?.languages?.includes(item?.language)
            ) {
                return false;
            }

            if (
                filters?.type &&
                item?.titleType !== filters.type
            ) {
                return false;
            }

            return true;
        });

    }, [items, filters, isPersonData, search]);


    // -------------------------
    // SORT
    // -------------------------

    const sortedItems = useMemo(() => {

        const list = [...filteredItems];

        if (isPersonData) {
            switch (sort) {
                case 'newest':
                    return list.sort((a, b) => Number(b.birthYear || 0) - Number(a.birthYear || 0));
                case 'oldest':
                    return list.sort((a, b) => Number(a.birthYear || 0) - Number(b.birthYear || 0));
                case 'name':
                    return list.sort((a, b) => (a?.name || a?.fullName || '').localeCompare(b?.name || b?.fullName || ''));
                case 'popularity':
                default:
                    return list.sort((a, b) => Number(b.ranking || 0) - Number(a.ranking || 0));
            }
        }

        switch (sort) {

            case "rating":
                return list.sort(
                    (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
                );

            case "newest":
                return list.sort(
                    (a, b) => Number(b.releaseYear || 0) - Number(a.releaseYear || 0)
                );

            case "oldest":
                return list.sort(
                    (a, b) => Number(a.releaseYear || 0) - Number(b.releaseYear || 0)
                );

            case "title":
                return list.sort(
                    (a, b) =>
                        (a.title || '').localeCompare(b.title || '')
                );

            case "popularity":
            default:
                return list.sort(
                    (a, b) =>
                        Number(b.ranking || 0) - Number(a.ranking || 0)
                );
        }

    }, [filteredItems, isPersonData, sort]);


    // -------------------------
    // PAGINATION
    // -------------------------

    const totalPages = Math.ceil(
        sortedItems.length / ITEMS_PER_PAGE
    );

    const currentItems = useMemo(() => {

        const startIndex =
            (page - 1) * ITEMS_PER_PAGE;

        return sortedItems.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        );

    }, [sortedItems, page]);


    // -------------------------
    // RESET PAGE
    // -------------------------


    const containerRef = useRef(null);

    useEffect(() => {
        containerRef.current?.scrollTo({
            top: 0,
            left:0,
            behavior: 'instant',
        });
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [filters, search, sort]);

    //  useEffect(() => {

    //     handleScrollTop()

    // }, [page]);


    if (isLoading) {
        return <Loading />;
    }

    if (error) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center px-4 text-center text-red-400">
                <p className="text-lg">{error.message || "Unable to load this explore list."}</p>
            </div>
        );
    }

    if (!config) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center px-4 text-center text-dark-2 uppercase">
                <p className="text-2xl font-semibold">No data available currently for this specific end-point</p>
            </div>
        );
    }


    return (
        <div className="relative flex flex-col w-full h-max min-h-screen overflow-y-auto" ref={containerRef} >

            <h2 className='absolute text-[clamp(8rem,14vw,16rem)] top-24 place-self-center  text-gray-400/10 font-extrabold '>Explore</h2>

            <div className="relative flex justify-center w-full min-h-56 p-4  items-end">

                <div className="flex gap-4 text-3xl text-center items-center justify-center w-full  min-h-full pt-24 " style={{



                }}>

                    <h1 className="text-n-1/50 capitalize font-semibold text-[clamp(4rem,14vw,8rem)] italic">{config ? config.title : key}</h1>
                </div>



            </div>
            {/* Dynamic List */}

            <div className="flex flex-col xl:flex-row gap-4 w-full h-full p-4">
                {/* Filters Tab */}
                <div className="flex w-full xl:w-[30%] h-full flex-col gap-4 p-4 bg-dark-4 bg-opacity-40">
                    <div className="flex items-center justify-between">
                        <h2 className="text-white text-xl font-bold">Filter</h2>
                        {(
                            isPersonData
                                ? (filters.profession || filters.bornTodayOnly || filters.minYear || filters.maxYear)
                                : (filters?.genres?.length > 0 || filters.rating !== null || filters.minYear || filters.maxYear)
                        ) && (
                                <button
                                    type="button"
                                    className="text-sm text-blue-400"
                                    onClick={() => setFilters({
                                        genres: [],
                                        rating: null,
                                        minYear: "",
                                        maxYear: "",
                                        languages: [],
                                        type: null,
                                        profession: "",
                                        bornTodayOnly: false,
                                    })}
                                >
                                    Clear
                                </button>
                            )}
                    </div>


                    {/* different filters according to the data is about celebs or titles */}

                    {!isPersonData ? (
                        <>
                            <fieldset className="flex flex-col gap-3">
                                <legend className="mb-1 text-dark-1 font-semibold">Genres</legend>
                                {availableGenres.length > 0 ? availableGenres.map(genre => (
                                    <label key={genre} className="flex items-center gap-2 text-dark-1 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={filters?.genres?.includes(genre)}
                                            onChange={() => toggleGenre(genre)}
                                            className="accent-yellow-500"
                                        />
                                        <span>{genre}</span>
                                    </label>
                                )) : (
                                    <p className="text-dark-2 text-sm">No genres available</p>
                                )}
                            </fieldset>

                            <fieldset className="flex flex-col gap-2">
                                <legend className="mb-1 text-dark-1 font-semibold">Minimum rating</legend>
                                <div className="flex justify-between text-sm text-dark-1">
                                    <span>Any</span>
                                    <span>{filters.rating === null ? "Any" : `${filters.rating}/10`}</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="10"
                                    step="0.1"
                                    value={filters?.rating ?? 0}
                                    onChange={(event) => setFilters(currentFilters => ({
                                        ...currentFilters,
                                        rating: Number(event.target.value) === 0 ? null : Number(event.target.value),
                                    }))}
                                    className="w-full accent-yellow-500"
                                    aria-label="Minimum rating"
                                />
                            </fieldset>

                            <fieldset className="flex flex-col gap-2">
                                <legend className="mb-1 text-dark-1 font-semibold">Release year</legend>
                                <label className="flex flex-col gap-1 text-sm text-dark-1">
                                    From {filters.minYear || yearRange.min}
                                    <input
                                        type="range"
                                        min={yearRange.min}
                                        max={yearRange.max}
                                        value={filters.minYear || yearRange.min}
                                        onChange={(event) => setFilters(currentFilters => ({
                                            ...currentFilters,
                                            minYear: Math.min(Number(event.target.value), Number(filters.maxYear || yearRange.max)) === yearRange.min
                                                ? ""
                                                : String(Math.min(Number(event.target.value), Number(filters.maxYear || yearRange.max))),
                                        }))}
                                        className="w-full accent-yellow-500"
                                        aria-label="Minimum release year"
                                    />
                                </label>
                                <label className="flex flex-col gap-1 text-sm text-dark-1">
                                    To {filters.maxYear || yearRange.max}
                                    <input
                                        type="range"
                                        min={yearRange.min}
                                        max={yearRange.max}
                                        value={filters.maxYear || yearRange.max}
                                        onChange={(event) => setFilters(currentFilters => ({
                                            ...currentFilters,
                                            maxYear: Math.max(Number(event.target.value), Number(filters.minYear || yearRange.min)) === yearRange.max
                                                ? ""
                                                : String(Math.max(Number(event.target.value), Number(filters.minYear || yearRange.min))),
                                        }))}
                                        className="w-full accent-yellow-500"
                                        aria-label="Maximum release year"
                                    />
                                </label>
                            </fieldset>
                        </>
                    ) : (
                        <>
                            <fieldset className="flex flex-col gap-2">
                                <legend className="mb-1 text-dark-1 font-semibold">Profession</legend>
                                <select
                                    value={filters.profession}
                                    onChange={(event) => setFilters(currentFilters => ({ ...currentFilters, profession: event.target.value }))}
                                    className="rounded border border-dark-2/50 bg-dark-2 px-3 py-2 text-dark-1 outline-none"
                                >
                                    <option value="">All professions</option>
                                    {availableProfessions.map(profession => (
                                        <option key={profession} value={profession}>{profession}</option>
                                    ))}
                                </select>
                            </fieldset>

                            <label className="flex items-center gap-2 text-dark-1 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={filters.bornTodayOnly}
                                    onChange={() => setFilters(currentFilters => ({ ...currentFilters, bornTodayOnly: !currentFilters.bornTodayOnly }))}
                                    className="accent-yellow-500"
                                />
                                <span>Born today only</span>
                            </label>

                            <fieldset className="flex flex-col gap-2">
                                <legend className="mb-1 text-dark-1 font-semibold">Birth year</legend>
                                <label className="flex flex-col gap-1 text-sm text-dark-1">
                                    From {filters.minYear || yearRange.min}
                                    <input
                                        type="range"
                                        min={yearRange.min}
                                        max={yearRange.max}
                                        value={filters.minYear || yearRange.min}
                                        onChange={(event) => setFilters(currentFilters => ({
                                            ...currentFilters,
                                            minYear: Math.min(Number(event.target.value), Number(filters.maxYear || yearRange.max)) === yearRange.min
                                                ? ""
                                                : String(Math.min(Number(event.target.value), Number(filters.maxYear || yearRange.max))),
                                        }))}
                                        className="w-full accent-yellow-500"
                                        aria-label="Minimum birth year"
                                    />
                                </label>
                                <label className="flex flex-col gap-1 text-sm text-dark-1">
                                    To {filters.maxYear || yearRange.max}
                                    <input
                                        type="range"
                                        min={yearRange.min}
                                        max={yearRange.max}
                                        value={filters.maxYear || yearRange.max}
                                        onChange={(event) => setFilters(currentFilters => ({
                                            ...currentFilters,
                                            maxYear: Math.max(Number(event.target.value), Number(filters.minYear || yearRange.min)) === yearRange.max
                                                ? ""
                                                : String(Math.max(Number(event.target.value), Number(filters.minYear || yearRange.min))),
                                        }))}
                                        className="w-full accent-yellow-500"
                                        aria-label="Maximum birth year"
                                    />
                                </label>
                            </fieldset>
                        </>
                    )}
                </div>

                {/* List Tab */}
                <div className='w-full h-full  p-2 '>
                    {/* menu or navigation */}
                    <div className="flex justify-between items-center gap-4 mb-4">

                        <div className="relative flex  w-full justify-end items-end">
                            <button
                                type="button"
                                onClick={() => setIsSortMenuOpen(currentValue => !currentValue)}
                                className="bg-dark-4 border border-dark-2/50 rounded px-3 py-2 text-white"
                                aria-expanded={isSortMenuOpen}
                                aria-haspopup="menu"
                            >
                                Sort by: {formatFilterLabel(sort)}
                            </button>
                            {isSortMenuOpen && (
                                <div className="absolute right-0 z-10 mt-1 flex min-w-40 flex-col bg-dark-4 border border-dark-2/50 rounded p-1" role="menu">
                                    {(isPersonData ? ["popularity", "name", "newest", "oldest"] : ["popularity", "rating", "newest", "oldest", "title"]).map(sortOption => (
                                        <button
                                            key={sortOption}
                                            type="button"
                                            onClick={() => {
                                                setSort(sortOption);
                                                setIsSortMenuOpen(false);
                                            }}
                                            className="px-3 py-2 text-left text-white hover:bg-dark-2/30"
                                            role="menuitem"
                                        >
                                            {formatFilterLabel(sortOption)}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="w-full h-full flex flex-col gap-4">
                        {currentItems.length > 0 ? currentItems.map((item, index) => {
                            const listIndex = (page - 1) * ITEMS_PER_PAGE + index + 1;

                            if (isPersonData) {
                                const personName = item?.name || item?.fullName || 'Unknown person';
                                const personProfession = [item?.profession, item?.primaryProfession, item?.jobTitle]
                                    .filter(Boolean)
                                    .join(', ');

                                return (
                                    <article key={item.id || `${personName}-${index}`} className="w-full h-max flex flex-col bg-dark-4 bg-opacity-40 backdrop-blur-3xl border-b-2 border-dark-2/50 py-2">
                                        <div className="flex gap-3 w-full h-max p-2 items-center">
                                            <NavLink
                                                to={`/search/celeb/${item.id}`}
                                                aria-label={`View ${personName}`}
                                                className="w-20 h-20 shrink-0 overflow-hidden rounded-full border border-dark-2/50 bg-dark-3"
                                            >

                                                <LazyComponent>
                                                    <img className="h-full w-full object-cover object-top" src={item?.image || item?.primaryImage || PersonAlt} alt={personName} />
                                                </LazyComponent>
                                            </NavLink>
                                            <div className="flex flex-col gap-2 w-full h-full py-2 text-dark-1">

                                                <LazyComponent>
                                                    <div className="flex gap-2 px-2">
                                                        <span className="relative text-white font-semibold">{listIndex}.</span>
                                                        <NavLink to={`/search/celeb/${item.id}`} className="text-white font-extrabold hover:text-yellow-400">
                                                            {personName}
                                                        </NavLink>
                                                    </div>
                                                </LazyComponent>
                                                <div className="flex flex-wrap gap-3 place-items-center px-2 text-sm">
                                                    {Number(item?.birthYear) > 0 && <p>Born {item.birthYear}</p>}
                                                    {personProfession && <p>{personProfession}</p>}
                                                </div>
                                                <div className="flex gap-4 px-2 text-sm">
                                                    {item?.birthString && item.birthString !== "0" && <p className="text-dark-2">{item.birthString}</p>}
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                );
                            }

                            return (
                                <article key={item.id} className="w-full h-max flex flex-col bg-dark-4 bg-opacity-40 backdrop-blur-3xl border-b-2 border-dark-2/50 py-2">
                                    <div className="flex gap-3 w-full h-max p-2 items-center">
                                        <div className="max-w-20 h-max rounded-xl rounded-tr-none overflow-hidden">
                                            <img className="aspect-[2/3] object-cover" src={item?.image || MovieAlt} alt={item?.title} />
                                        </div>
                                        <div className="flex flex-col gap-2 w-full h-full py-2 text-dark-1">
                                            <div className="flex gap-2 px-2">
                                                <span className="relative text-white font-semibold">{listIndex}.</span>
                                                <p className="text-white font-extrabold">{item?.title}</p>
                                            </div>
                                            <div className="flex gap-3 place-items-center px-2 text-sm">
                                                <p>{item?.releaseYear || "Unknown year"}</p>
                                                <p>{item?.titleType}</p>
                                            </div>
                                            <div className="flex gap-4 px-2 text-sm">
                                                <div className="flex gap-1 font-medium place-items-center">
                                                    <RatingIcon className="w-[1.125rem] h-auto" />
                                                    <p>{item?.rating}</p>
                                                </div>
                                                <p className="text-dark-2">{item?.genres?.join(", ")}</p>
                                            </div>
                                        </div>
                                    </div>
                                    {item?.plot && <div className="w-full text-sm line-clamp-3 px-4">{item?.plot}</div>}
                                </article>
                            );
                        }) : (
                            <p className="p-4 text-dark-1">No {isPersonData ? 'people' : 'titles'} match the selected filters.</p>
                        )}
                    </div>

                    {/* pagination */}

                    <div className='w-full min-h-20 '>
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            setPage={setPage}
                        />
                    </div>

                </div>
            </div>

        </div>

    )
}

export default Explore;