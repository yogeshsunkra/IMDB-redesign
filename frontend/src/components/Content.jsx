import React, { Suspense, lazy } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
const Celeb = lazy(() => import('../pages/Celeb'))
const Title = lazy(() => import('../pages/Title'))
const Search = lazy(() => import('../pages/Search'))
const Explore = lazy(() => import('../pages/Explore'))
const DynamicPage = lazy(() => import('../pages/DynamicPage'))
import HomePage from '../pages/HomePage';
import NotFound from 'src/pages/NotFound';

const SectionFallback = () => (
  <div className='h-40 w-full rounded-2xl bg-dark-4/40 animate-pulse' />
);


const Content = () => {


  return (
    <div>

      <Routes>
        <Route path='/home' element={<HomePage />}></Route>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/search/title/:id'
          element={<Suspense fallback={SectionFallback}>  <Title /></Suspense>}>
        </Route>
        <Route path='/search/celeb/:id'
          element={<Suspense fallback={SectionFallback}>  <Celeb /></Suspense>}>
        </Route>
        <Route path='/searchResults/:input'
          element={<Suspense fallback={SectionFallback}>  <Search/></Suspense>}>
        </Route>
        <Route path='/search/explore/:key'
          element={<Suspense fallback={SectionFallback}>  <Explore /></Suspense>}>
        </Route>
        <Route path='/search/exploree'
          element={<Suspense fallback={SectionFallback}>  <DynamicPage/></Suspense>}>
        </Route>
        <Route path='*'
          element={<Suspense fallback={SectionFallback}>  <NotFound/></Suspense>}>
        </Route>
      </Routes>

    </div>
  )
}

export default Content
