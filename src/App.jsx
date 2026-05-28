  import { useEffect, useState } from 'react'
  import React from 'react'
  import './App.css'
  import { ToastContainer } from 'react-toastify'
  import 'react-toastify/dist/ReactToastify.css'
  import Card from './components/Card'
  import Cards from './components/Cards'
  import Filters from './components/Filters'
  import Navbar from './components/Navbar'
  import Data from '../../project4/src/Data'
  import {apiUrl,filterData} from './Data'
  import Spinner from './components/Spinner'
  import { toast } from 'react-toastify'

  function App() {
  const[courses,setCourses]=useState(null);
  const[loading,setLoading]=useState(true); 
  const[category,setCategory]=useState(filterData[0].title); 
    useEffect(()=>{
      const fetchData=async()=>{
        setLoading(true);
      try{
          const res=await fetch(apiUrl);
          const output=await res.json();
          setCourses(output.data);
      }   
      catch(error){
        toast.error("Something went wrong")
      }
      setLoading(false);
    }
    fetchData();
  },[]);

    return (
      <div className='min-h-screen flex flex-col bg-gray-500'>
        <div>
          <Navbar />
        </div>
        <div>
          <Filters 
          filterData={filterData}
           category={category}
           setCategory={setCategory} 
           />
        </div>
        <div className='w-11/12 flex flex-wrap 
        max-w-[1200px] items-center mx-auto py-4 justify-center'>
          {
            loading ? (<Spinner />) : (<Cards courses={courses} category= {category}/>)
          } 
        </div>
      </div>
    );
  }
  export default App;




    //const[text,setText]=useState('')
    //const[name,setName]=useState('love')

  //variation 1:useEffect hook at every render
  // useEffect(()=>{
  //   console.log("UI rendering done")
  //});


  //variation 2:useEffect hook at first render
  //useEffect(()=>{
  //   console.log("UI Rendering done")
  //},[]);


  //variation 3:useEffect hook on whenever dependency changes
  //useEffect(()=>{
  //    console.log("Change observed")
  //},[name]);  
    

  //variation 4:to handle unmounting of a components
  //useEffect(()=>{
      //adding event listener  
  //    console.log("Listener added")

  //     return()=>{
  //      console.log("Listener removed")
  //     } 
  //},[text]);

  /*function changeHandler(event){
      setText(event.target.value);
      console.log(text);
    }
    return (
      <div className='App'>
        <input type="text" onChange={changeHandler}></input>
      </div>
    ) */

      //hii