import { makeStyles } from '@mui/styles'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { TrendingCoins } from '../../config/api';
import { CryptoState } from '../../CryptoContext';
import 'swiper/css'
import { Swiper, SwiperSlide } from 'swiper/react';

const useStyles = makeStyles(() => ({
     carousel: {
          height: '50%',
          display: 'flex',
          alignItems: 'center',
          color : 'gold'
     }
}))

export function numberWithCommas(x) {
     return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

const Carousel = () => {
     const [trending, setTrending] = useState([])
     const classes = useStyles();

     const { currency, symbol } = CryptoState()

     const fetchTrendingCoins = async () => {
          const { data } = await axios.get(TrendingCoins(currency))
          setTrending(data)
     }
     // console.log(trending)
     useEffect(() => {
          fetchTrendingCoins()
     }, [currency])

     const items = trending.map((coin) => {
          const profit = coin.price_change_percentage_24h >= 0;

          return (
               
               <SwiperSlide style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <img
                         src={coin?.image}
                         alt={coin.name}
                         height='80'
                         style={{ marginBottom: 10 }}
                    />

                    <span>
                         {coin?.symbol}
                         &nbsp;
                         <span
                              style={{
                                   color: profit > 0 ? 'rgb(14, 203, 129)' : 'red',
                                   fontWeight: 500
                              }}
                         >
                              {profit && '+'}{coin?.price_change_percentage_24h?.toFixed(2)}%
                         </span>
                    </span>
                    {/* <br /> */}
                    <span style={{ fontSize: 16, fontWeight: 500, }}>
                         {symbol}{numberWithCommas(coin?.current_price.toFixed(2))}
                    </span>
               </SwiperSlide>
          )
     })

     const responsive = {
          0: {
               items: 2,
          },
          512: {
               items: 4
          },
     }

     return (
          <div className={classes.carousel}>
          {/* <div> */}
               <Swiper
                    spaceBetween={20}
                    slidesPerView={10}
                    autoplay
                    mousewheel
               >
                    {items}
               </Swiper>
          </div>
     )
}

export default Carousel
