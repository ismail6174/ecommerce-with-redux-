import React, { useEffect } from 'react'
import AppBarNav from './Header'
import { useDispatch, useSelector } from 'react-redux'
import { fetchData } from '../Store/Slices/Basicslice'
import productReducer from "../Store/Slices/Basicslice"
import LinearProgress from '@mui/material/LinearProgress';
import OneCard from './OneCards'
import Cards from './Cards'


const Home = () => {

    // const  = useSelector((state)=> (state.productReducer));

    const { product,isloading, isError, isSuccess } = useSelector((state) => state.productReducer);
    
    


    
const dispatch = useDispatch();

useEffect(()=>{
dispatch(fetchData())
},[])

  return (
    <div>

{
    isloading ?       <LinearProgress/> :   <AppBarNav/>

}

<div style={{display:'flex', flexWrap:'wrap',gap:60,marginTop:"70px"}}>
    {
        product.map((e,i)=>{
            return <OneCard img={e.image} title={e.title} desc={e.description} rate={e.rating.rate}/>
        })
    }
</div>

    
    </div>
  )
}

export default Home
