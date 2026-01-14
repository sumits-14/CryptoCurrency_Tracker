import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CryptoState } from '../CryptoContext';
import axios from 'axios';
import { SingleCoin } from '../config/api';
import { makeStyles } from '@mui/styles';
import CoinInfo from '../components/Banner/CoinInfo';
import { LinearProgress, Typography } from '@mui/material';
import parse from 'html-react-parser'
import { numberWithCommas } from '../components/Banner/Carousel';

function CoinPage() {

  const { id } = useParams();
  const [coin, setCoin] = useState()

  const { currency, symbol } = CryptoState()

  const fetchCoin = async () => {
    const { data } = await axios.get(SingleCoin(id))

    setCoin(data)
  }

  useEffect(() => {
    fetchCoin()
  }, [])

  // console.log(currency)

  // const useStyles = makeStyles(() => {({
  //   })
  // })
  // const classes = useStyles()
  // console.log(coin)

  if (!coin) return <LinearProgress style={{ backgroundColor: 'gold' }} />

  return (
    <div className='coin-container'>
        <div className='sidebar'>
          <img
            src={coin?.image.large}
            alt={coin?.name}
            height='200'
            style={{ marginBottom: 20 }}
          />
          <Typography
            variant='h3'
            className='coin-heading'
          >
            {coin?.name}
          </Typography>

          <Typography
            className='description'
          >
            {parse(`${coin?.description.en.split('. ')[0]}`)}
          </Typography>
        </div>

        <div className='market-data'>
          <span style={{ display: 'flex' }}>
            <Typography
              variant='h5'
              className='coin-heading'
            >
              Rank:
            </Typography>
            &nbsp; &nbsp;
            <Typography
              variant='h5'
              style={{ fontFamily: 'Montserrat' }}
            >
              {coin?.market_cap_rank}
            </Typography>
          </span>

          <span style={{ display: 'flex' }}>
            <Typography
              variant='h5'
              className='coin-heading'
            >
              Current Price:
            </Typography>
            &nbsp; &nbsp;
            <Typography
              variant='h5'
              style={{ fontFamily: 'Montserrat' }}
            >
              {symbol}{' '}
              {numberWithCommas(coin?.market_data.current_price[currency.toLowerCase()])}
            </Typography>
          </span>

          <span style={{ display: 'flex' }}>
            <Typography
              variant='h5'
              className='coin-heading'
            >
              Market Cap :{' '}
            </Typography>
            &nbsp; &nbsp;
            <Typography
              variant='h5'
              style={{ fontFamily: 'Montserrat' }}
            >
              {symbol}{' '}
              {numberWithCommas(
                coin?.market_data.market_cap[currency.toLowerCase()].toString().slice(0, -6)
              )}
            </Typography>
          </span>
        </div>
      <CoinInfo coin={coin} />
    </div>
  )
}

export default CoinPage
