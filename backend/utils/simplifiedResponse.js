
import { generateImageHash } from "./generateImageHash.js";


export const simplifiedHomePageResponse = (items) => {


  if (!Array.isArray(items)) {

    items = [items];
  }

  return items?.map((item, index) => ({


    id: item?.id ?? item?.title?.id ?? index,

    title: item?.originalTitleText?.text ?? item?.title?.originalTitleText?.text ?? "untitled",

    plot: item?.plot?.plotText?.plainText || item?.title?.plot?.plotText?.plainText,

    ratable: item?.canRateTitle?.isRatable || item?.title?.canRateTitle?.isRatable,

    isAdult: item.isAdult || item.title?.isAdult || "none",

    image: item?.primaryImage?.imageUrl ?? item?.title?.primaryImage?.imageUrl,

    primaryImage: item?.primaryImage,

    ranking: item.chartMeterRanking?.currentRank ?? item.title?.chartMeterRanking?.currentRank ?? "0",

    rating: item.ratingsSummary?.aggregateRating ?? item.title?.ratingsSummary?.aggregateRating ?? "--",

    voteCount: item.ratingsSummary?.voteCount || item.title?.ratingsSummary?.voteCount || "--",

    releaseDay: item.releaseDate?.day || item.title?.releaseDate?.day || "",

    releaseMonth: item.releaseDate?.month || item.title?.releaseDate?.month || "",

    releaseYear: item.releaseYear?.year || item.title?.releaseYear?.year || "",

    country: item.releaseDate?.country?.text || item.title?.releaseDate?.country?.text || "IN",

    titleRating: item.titleCertificate?.rating || item.title?.titleCertificate?.rating || "",

    runtime: item.titleRuntime?.seconds || item.title?.titleRuntime?.seconds || "00",

    titleType: item.titleType?.text || item.title?.titleType?.text || "--",

    trailerId: item.latestTrailer?.id || item.title?.latestTrailer?.id || index,

    trailerDescription: item.latestTrailer?.description?.value || item.title?.latestTrailer?.description?.value || "",

    trailerName: item.latestTrailer?.name?.value || item.title?.latestTrailer?.name?.value || "",

    trailerImage: item.latestTrailer?.primaryImage?.imageUrl || item.title?.latestTrailer?.primaryImage?.imageUrl || "",

    trailerRuntime: item.latestTrailer?.runtime?.value || item.title?.latestTrailer?.runtime?.value || "--",

    name: item.nameText?.text || item.title?.nameText?.text || "Someone",

    fullName: item?.fullName || "someone",

    profession: Array.isArray(item?.primaryProfession)
      ? item.primaryProfession
        .map(profession => typeof profession === "string" ? profession : profession?.text)
        .filter(Boolean)
        .join(", ")
      : item?.primaryProfession?.text ||
        item?.profession?.text ||
        item?.profession ||
        item?.jobTitle ||
        "",

    birthDay: item.birthDateComponents?.dateComponents?.day || item.title?.birthDateComponents?.dateComponents?.day || "0",

    birthMonth: item.birthDateComponents?.dateComponents?.month || item.title?.birthDateComponents?.dateComponents?.month || "0",

    birthYear: item.birthDateComponents?.dateComponents?.year || item.title?.birthDateComponents?.dateComponents?.year || "0",

    birthString: item.birthDateComponents?.displayableProperty?.value?.plainText || item.title?.birthDateComponents?.displayableProperty?.value?.plainText || "0",

  })

  )
}

export const simplifiedTitleResponse = (data) => {
  if (!data) return null;

  console.log("Simplified Title Response")

  return {
    id: data?.overview?.id,
    title: data?.overview?.primaryTitle,
    originalTitle: data?.overview?.originalTitle,
    type: data?.overview?.type,
    description: data?.overview?.description,

    image: {
      url:data?.overview?.primaryImage,
      hash:generateImageHash( data?.overview?.primaryImage),
    },
    trailer: data?.overview?.trailer,

    releaseDate: data?.overview?.releaseDate,
    year: data?.overview?.startYear,
    runtime: data?.overview?.runtimeMinutes,

    rating: data?.overview?.averageRating,
    contentRating: data?.overview?.contentRating,
    votes: data?.overview?.numVotes,

    genres: data?.overview?.genres || [],
    interests: data?.overview?.interests || [],
    languages: data?.overview?.spokenLanguages || [],
    countries: data?.overview?.countriesOfOrigin || [],

    budget: data?.overview?.budget,
    grossWorldwide: data?.overview?.grossWorldwide,

    productionCompanies:
      data?.overview?.productionCompanies?.map((company) => ({
        id: company?.id,
        name: company?.name,
      })) || [],

    directors:
      data?.overview?.directors?.map((director) => ({
        id: director?.id,
        name: director?.fullName,
      })) || [],

    writers:
      data?.overview?.writers?.map((writer) => ({
        id: writer?.id,
        name: writer?.fullName,
      })) || [],

    cast:
      data?.overview?.cast?.map((person) => ({
        id: person?.id,
        name: person?.fullName,
        image: {
          url:person?.primaryImage,
          hash:generateImageHash(person?.primaryImage)
        },
        role: person?.job,
        characters: person?.characters || [],
      })) || [],

    similarTitles:
      data?.similarTitle?.map((title) => ({
        id: title?.id,
        title: title?.primaryTitle,
        type: title?.type,
        image: {
          url: title?.primaryImage,
          hash: generateImageHash(title?.primaryImage)
        },
        releaseDate: title?.releaseDate,
        year: title?.startYear,
        rating: title?.averageRating,
        genres: title?.genres || [],
      })) || [],
  };
};




export const simplifiedPersonResponse = (data) => {
  const overview = data?.overview?.data?.name || {};
  const knownFor = data?.knownFor?.data?.name?.knownFor?.edges || [];
  const awards = data?.awards?.data?.name || {};
  const quotes = data?.quotes?.data?.name?.quotes || {};
  const images = data?.images?.data?.name?.images || {};

  return {

    id: overview?.id,
    name: overview?.nameText?.text,
    image: {
      url:overview?.primaryImage?.url,
      hash:generateImageHash(overview?.primaryImage?.url)
    },
    bio: overview?.bio?.text?.plainText,
    birthName: overview?.birthName?.text,
    birthDate: overview?.birthDate?.displayableProperty?.value?.plainText,
    birthPlace: overview?.birthLocation?.text,
    height: overview?.height?.displayableProperty?.value?.plainText,
    isAlive: overview?.deathStatus === "ALIVE",

    officialLinks:
      overview?.officialLinks?.edges?.map(({ node }) => ({
        platform: node?.label,
        url: node?.url,
      })) || [],


    knownFor: knownFor.map(({ node }) => ({
      id: node?.title?.id,
      title: node?.title?.titleText?.text,
      originalTitle: node?.title?.originalTitleText?.text,
      image: {
        url:node?.title?.primaryImage?.url,
        hash:generateImageHash(node?.title?.primaryImage?.url)
      },
      year: node?.title?.releaseYear?.year,
      releaseDate: node?.title?.releaseDate,
      rating: node?.title?.ratingsSummary?.aggregateRating,
      type: node?.title?.titleType?.text,

      role: node?.credit?.category?.text,

      characters:
        node?.credit?.characters?.map((c) => c?.name) || [],
    })),

    awards: {
      wins: awards?.totalWins?.total || 0,
      nominations: awards?.totalNominations?.total || 0,
    },

    quotes: {
      total: quotes?.total || 0,

      items:
        quotes?.edges?.map(({ node }) => ({
          id: node?.id,
          quote: node?.text?.plainText,
        })) || [],
    },

    images: {
      total: images?.total || 0,

      items:
        images?.edges?.map(({ node }) => ({
          id: node?.id,
          image:{
            url:node?.url,
            hash:generateImageHash(node?.url)
          },
          caption: node?.caption?.plainText,
          type: node?.type,

          titles:
            node?.titles?.map((title) => ({
              id: title?.id,
              title: title?.titleText?.text,
              year: title?.releaseYear?.year,
            })) || [],

          people:
            node?.names?.map((person) => ({
              id: person?.id,
              name: person?.nameText?.text,
            })) || [],
        })) || [],
    },
  };
};