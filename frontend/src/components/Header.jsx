import React from "react";
import { useState, useEffect, lazy, Suspense } from "react";
import { enablePageScroll, disablePageScroll } from "scroll-lock";
import Logo from "../assets/logo.svg";
import AuthModal from "./AuthModal.jsx";
const Button = lazy(() => (
  import("./Button")
))

import { AutoComplete } from "src/api/apiCalling.jsx"

const HamburgerMenu = lazy(() => import("react-icons/rx").then((module) => ({ default: module.RxHamburgerMenu })));
const SearchIcon = lazy(() => import("react-icons/io5").then((module) => ({ default: module.IoSearch })));
const CloseIcon = lazy(() => import("react-icons/io5").then((module) => ({ default: module.IoCloseOutline })));
const ArrowDownIcon = lazy(() => import("react-icons/io").then((module) => ({ default: module.IoIosArrowDown })));
const PersonIcon = lazy(() => import("react-icons/io5").then((module) => ({ default: module.IoPersonSharp })));
const FilmIcon = lazy(() => import("react-icons/io").then((module) => ({ default: module.IoMdFilm })));

const LazyIcon = ({ icon: Icon, className }) => (
  <Suspense fallback={<span className={`inline-block h-5 w-5 ${className || ""}`} />}>
    <Icon className={className} />
  </Suspense>
);
import { menuItems } from "../constants/data.jsx";

import { NavLink, useLocation, useNavigate } from "react-router-dom";
import OutsideClickHandler from "react-outside-click-handler";
import { useAutoCompleteData } from "src/hooks/useAutoCompleteData.jsx";




const Header = () => {
  const [openNavigation, setOpenNavigation] = useState(false);
  const [openSearchBar, setOpenSearchBar] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [activeIndex, setActiveIndex] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [input, setInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState(false);
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const location = useLocation();

  const navigate = useNavigate();



  useEffect(() => {
    enablePageScroll();
    setSearchQuery(false);
    setOpenSearchBar(false);
  }, [location.pathname]);


  useEffect(() => {

    if (input?.trim() === "") {
      setSearchQuery(false);
      enablePageScroll();
    }
    else {
      
      setSearchQuery(true);
    }



    const timer = setTimeout(() => {


      if (input?.trim() !== "") {

          // const {
          //   data: data,
          //   isLoading: loading,
          //   error : error
          // } = useAutoCompleteData(input);

          useAutoCompleteData(input).then(
            data => setSearchResults(data),
            isLoading => setLoading(isLoading),
            error => setError(error),

          )


          console.log(searchResults,"HEADER AUTO COMPLETE")

      }

    }, 500)



    return () => clearTimeout(timer);


  }, [input])


  useEffect(() => {
    console.log("INPUT CHANGED:", input);
  }, [input]);


  useEffect(() => {
    console.log("PATH CHANGED:", location.pathname);
  }, [location.pathname]);

  const toggleNavbar = () => {
    if (openNavigation) {
      enablePageScroll();
      setOpenNavigation(false);
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };
  const toggleSearchBar = () => {
    if (openSearchBar) {
      enablePageScroll()
      setOpenSearchBar(false);
    } else {
      setOpenSearchBar(true);
    }
  };

  const handleClick = () => {
    if (openNavigation) {
      enablePageScroll();
      setOpenNavigation(false);
    } else {
      return;
    }
  };


  const handleSeeAll = () => {

    enablePageScroll();
    setSearchQuery(false);


  };

  const handleClose = () => {


    enablePageScroll();
    setSearchQuery(false);
    setOpenSearchBar(false);


  }

  const openAuthModal = () => setModalOpen(true);
  const closeAuthModal = () => setModalOpen(false);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      if (focusedIndex < searchResults.length - 1) {
        setFocusedIndex(prev => prev + 1);
      }
    } else if (e.key === 'ArrowUp') {
      if (focusedIndex > 0) {
        setFocusedIndex(prev => prev - 1);
      }
    }
    else if (e.key === 'Enter' && focusedIndex >= 0) {
      e.preventDefault();
      const selectedResult = searchResults[focusedIndex];
      setSearchQuery(false);
      setInput('');
      window.location.href = `/search/query/${selectedResult.id}`;
    };
  }




  // }



  return (
    <div className=" relative w-full bg-dark-5 ">
      <div className="flex   items-center  ">

        <div className=" py-[1rem] lg:mx-[3rem] flex gap-4 w-full  justify-between items-center">



          {/******* Logo and Hamburger Menu *******/}

          <div className="flex gap-2 ">

            <Button className="block 2xl:hidden" onClick={toggleNavbar}>
              <LazyIcon icon={HamburgerMenu} />
            </Button>

            <NavLink to={`/home`} className="w-max h-max">
              <img src={Logo} alt="Logo" loading="lazy" />
            </NavLink>

          </div>


          {/******* Menu Items in Navigation (in bigger screens) *********  */}
          <div className=" hidden mx-6 items-center  2xl:flex ">
            {menuItems?.map((item, id) => (

              <div
                key={item.id}
                className=" mx-[1rem]  min-w-max"
                onMouseEnter={() => setDropdown(id)}
                onMouseLeave={() => setDropdown(null)}
              >
                <div className="relative line-clamp-1">
                  <a href="#" className="text-dark-1 hover:text-n-1 text-[clamp(12px,14vw,14px)]">
                    {item.text}
                  </a>

                </div>

                {/* Drop down */}

                <div
                  className={`absolute  transition ease-out-[2s] ${dropdown === id ? "grid" : "hidden"
                    } 
                                origin-bottom top-3/4  left-0 w-full h-[30rem] bg-dark-5 grid-cols-4 px-40 py-16 z-[100] `}
                >
                  <div className="grid col-span-3 grid-cols-3">
                    {item.subText.map((subItem, subIndex) => (
                      <NavLink key={subIndex} to={`search/${subItem?.path}`} className="mx-4 cursor-pointer hover:text-n-1">
                        <a>{subItem?.title}</a>
                      </NavLink>
                    ))}
                  </div>

                  <div>
                    <img src={item.icon} alt="icon" loading="lazy" />
                  </div>
                </div>


              </div>

            ))}
          </div>

          {/* Searchbar and search box  */}
          <div className=" w-full h-max ">

            <OutsideClickHandler display="flex" onOutsideClick={() => {


              enablePageScroll();
              setSearchQuery(false);

            }}>
              <div className="min-w-full hidden relative md:flex " >


                {/* Search Bar and input */}

                <div className="overflow-x-hidden rounded-xl w-full ">
                  <input
                    type="text"
                    autoComplete="off"
                    className=" w-full py-1 text-white bg-dark-4 px-[1rem] focus:outline-none"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value),
                        e.preventDefault()
                    }

                    }
                    onKeyDown={(e) => handleKeyDown(e)}


                  ></input>





                  {/* Search Bar dropdown for autocomplete and search results */}
                  <div className={` ${searchQuery ? "block" : "hidden"} absolute flex flex-col top-11 w-full bg-dark-4 bg-opacity-30 backdrop-blur-xl text-white  h-[70svh] overflow-y-scroll z-[100] `} style={{
                    scrollbarWidth: "none"
                  }}>

                    {
                      searchResults?.length > 0 ?
                        (

                          searchResults?.map((item, index) => (


                            <NavLink key={index} to={(item.id.startsWith("t") ? `search/title/${item.id}` : `search/celeb/${item.id}`)} className={`flex flex-row py-4 border-b-2  border-b-gray-500  px-2
                          hover:bg-dark-3 ${focusedIndex === index ? 'bg-n-1' : ''}`}
                              onClick={() => {

                                enablePageScroll();
                              setSearchQuery(false) }}

                            >
                              <div className="mr-4  bg-dark-4 rounded-md overflow-hidden flex items-center justify-center aspect-[2/3]" >
                                {
                                  item?.i ? (
                                    <img key={item?.i?.id} src={item.i ? item.i.imageUrl : ''}
                                      height={50} width={50} loading="lazy"></img>
                                  ) : (
                                    <div className="text-lt-2 text-[2rem] w-[56px] h-[70px] flex items-center justify-center">
                                      {item.q ? <LazyIcon icon={FilmIcon} /> : <LazyIcon icon={PersonIcon} />}
                                      {/* <span className="text-n-1 h4-bold">{index}</span> */}
                                    </div>
                                  )
                                }

                              </div>
                              <div>
                                <a className="h4">{item?.l}</a>
                                <p className="p1 text-dark-2">{item?.s}</p>
                              </div>

                            </NavLink>

                          )
                          )

                        ) : (
                          <div className="w-full  min-h-96 h-full  flex items-center justify-center">

                            <p>{`No Results for "${input}"`}</p>
                            <p></p>

                          </div>
                        )



                    }


                    {/* Search All Button for all the search results */}

                    <div className="relative bg-dark-3/80 text-n-2 w-full h-max flex   p-2 z-[200]" >

                      <NavLink to={`/searchResults/${input}`} state={{ searchResults }}
                        onClick={() => {

                          handleSeeAll();

                        }
                        }
                      >{`See All Results for "${input}"`}</NavLink>
                    </div>


                  </div>

                </div>


              </div>
            </OutsideClickHandler>
          </div>



          {/****** Sign In button section in larger viewport********/}

          <div className=" hidden  md:flex ">
            <Suspense>
              <Button>
                WatchList
              </Button>
            </Suspense>

            <Suspense>
              <Button className="min-w-full" onClick={openAuthModal}>
                Sign In
              </Button>
            </Suspense>

          </div>

        </div>



        {/***********  mobile only Sign In and Search buttons *************/}
        <div className="flex items-center   md:hidden">
          <Suspense>
            <Button px="px-[1rem]" onClick={toggleSearchBar}>
              <LazyIcon icon={SearchIcon} />
            </Button>
          </Suspense>

          <Suspense>

            <Button textClass='w-max' onClick={openAuthModal}>
              Sign In
            </Button>

          </Suspense>
        </div>


      </div >



      {/****** Mobile only Navigation Menu *******/}

      < div className={`absolute ${openNavigation ? "block" : "hidden"
        } 2xl:hidden top-0 left-0 right-[30%] md:right-[60%] xl:right-[65%]  bg-dark-3 h-screen z-50 drop-shadow-2xl overflow-scroll`}
        style={{
          scrollbarWidth: "none"
        }}
      >

        {/* ***** Close Button ****** */}
        < div className="absolute top-6 right-0 " >
          <Suspense>
            <Button px="px-[1rem] w-full" textClass="h2" onClick={handleClick}>
              <LazyIcon icon={CloseIcon} />
            </Button>
          </Suspense>
        </div >



        {/******** Accordions ********/}

        {/* Menu */}
        <div className="absolute top-20 w-full">
          {menuItems?.map((item, id) => (
            <div key={id} className={`  h3  mx-[2rem] py-[1rem] ${id === activeIndex ? 'text-n-1' : 'text-dark-1'} cursor-pointer hover:text-n-1`}
              onClick={() => id === activeIndex ? setActiveIndex('') : setActiveIndex(id)}>

              <div className="flex justify-between items-center">
                <div className="flex gap-10 items-center">
                  <img src={item.icon} width='40px' loading="lazy" />
                  <a>{item.text}</a>
                </div>

                <div className="">
                  <LazyIcon icon={ArrowDownIcon} />
                </div>
              </div>

              {/******** Sub-Menu  *******/}
              <div className={`flex flex-col p1 py-[1rem] px-[5rem] text-dark-1 ${id === activeIndex ? 'block border-solid border-b-2 border-[#78747430]' : 'hidden'}`}>
                {item?.subText?.map((subItem, subIndex) => (
                  <div key={subIndex} className="py-[0.5rem] cursor-pointer hover:text-n-1">
                    <a>{subItem.title}</a>
                  </div>

                ))}
              </div>

            </div>

          ))}
        </div>

      </div >


      {/************ Search Bar For Mobile View **************/}
      < OutsideClickHandler display="flex" onOutsideClick={() => {

        handleClose();
        setInput('');


      }}>
        <div className={`absolute ${openSearchBar ? "block" : "hidden"} 
                      md:hidden top-0 z-10 flex  bg-dark-4  items-center w-full h-full px-4 transition-transform`}>
          <div className="relative w-full h-max flex items-center">

            <div className="relative  backdrop-blur-sm ring-1 overflow-hidden rounded-[10px] ring-n-2  w-full z-[110]">
              <input
                type="text"
                autoComplete="off"
                className="w-full  py-1 text-white bg-dark-5 px-[1rem] focus:outline-none"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value)
                  e.preventDefault
                }

                }
              ></input>

            </div>


            {/* Drop Down Search Results Mobile */}

            <div className={` ${searchQuery ? "block" : "hidden"} absolute flex flex-col top-11 w-full bg-dark-4 bg-opacity-30 backdrop-blur-xl text-white  h-[70svh] overflow-y-scroll z-[110] `} style={{
              scrollbarWidth: "none"
            }}>

              {
                searchResults?.length > 0 ?
                  (

                    searchResults?.map((item, index) => (


                      <NavLink key={index} to={(item.id.startsWith("t") ? `search/title/${item.id}` : `search/celeb/${item.id}`)} className={`flex flex-row py-4 border-b-2  border-b-gray-500  px-2
                          hover:bg-dark-3 ${focusedIndex === index ? 'bg-n-1' : ''}`}
                        onClick={() =>{ 

                          enablePageScroll();
                          setSearchQuery(false)}}
                        onContextMenu={() => {

                        }}

                      >
                        <div className="mr-4  bg-dark-4 rounded-md overflow-hidden flex items-center justify-center aspect-[2/3]" >
                          {
                            item?.i ? (
                              <img key={item?.i?.id} src={item.i ? item.i.imageUrl : ''}
                                height={50} width={50} loading="lazy"></img>
                            ) : (
                              <div className="text-lt-2 text-[2rem] w-[56px] h-[70px] flex items-center justify-center">
                                {item.q ? <LazyIcon icon={FilmIcon} /> : <LazyIcon icon={PersonIcon} />}
                                {/* <span className="text-n-1 h4-bold">{index}</span> */}
                              </div>
                            )
                          }

                        </div>
                        <div>
                          <a className="h4">{item?.l}</a>
                          <p className="p1 text-dark-2">{item?.s}</p>
                        </div>

                      </NavLink>

                    )
                    )

                  ) : (
                    <div className="w-full  min-h-96 h-full  flex items-center justify-center">

                      <p>{`No Results for "${input}"`}</p>
                      <p></p>

                    </div>
                  )



              }


              {/* Search All Button for all the search results */}

              <div className="relative bg-dark-3/80 text-n-2 w-full h-max flex   p-2 z-[200]" >

                <NavLink to={`/searchResults/${input}`} state={{ searchResults }}
                  onClick={() => {

                    handleSeeAll()

                  }
                  }
                >{`See All Results for "${input}"`}</NavLink>
              </div>


            </div>






          </div>


          <div className=" flex items-center justify-items-center">

            <Suspense>
              <Button
                px="px-[1rem] "
                textClass="bold text-[1.5rem] "
                onClick={handleClose}
              >
                <LazyIcon icon={CloseIcon} />
              </Button>
            </Suspense>
          </div>



        </div>
      </OutsideClickHandler >

      <AuthModal isOpen={modalOpen} onClose={closeAuthModal} />
    </div >
  );
};

export default Header;