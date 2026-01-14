import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { CoinList } from '../config/api';
import { CryptoState } from '../CryptoContext';
import { Container, createTheme, LinearProgress, Pagination, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, ThemeProvider, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useNavigate } from 'react-router-dom';
import { numberWithCommas } from './Banner/Carousel';

const CoinsTable = () => {

     const [coins, setCoins] = useState([]);
     const [loading, setLoading] = useState(false)
     const [search, setSearch] = useState('')
     const [page, setPage] = useState(1)
     const navigate = useNavigate()

     const {currency, symbol} = CryptoState()

     const fetchCoins = async () => {
          const {data} = await axios.get(CoinList(currency))
          setCoins(data)
          // setLoading(true)
     }

     useEffect(() => {
          fetchCoins()
     }, [currency])

     const darkTheme = createTheme({
          palette : {
               primary : {
                    main : '#fff',
               },
               type : 'dark'
          }
     })

     const handleSearch = function() {
          return coins.filter((coin) => 
               coin.name.toLowerCase().includes(search) || coin.symbol.toLowerCase().includes(search)
          )
     }

     // const useStyles = makeStyles(() => ({
     //      rows : {
     //           background: 'red'
     //      }
     // }))
     // const classes = useStyles()
     // console.log(coins)

  return (
    <ThemeProvider theme={darkTheme}>
          <Container style={{textAlign:'center'}}>
               <Typography 
                    variant='h4'
                    style={{margin : 18, fontFamily : 'Montserrat'}}
               >
                    Cryptocurrency Prices by Market Cap
               </Typography>

               <TextField
                    label='Search for a Crypto Currency..'
                    variant='outlined'
                    style={{marginBottom : 20, width : '100%', backgroundColor:'rgba(49, 51, 54, 1)'}}
                    onChange={(e) => setSearch(e.target.value)}
               />

               <TableContainer>
                    {
                         loading ? (
                              <LinearProgress style={{backgroundColor:'gold'}}/>
                         ) : (
                              <Table>
                                   <TableHead style={{backgroundColor : '#EEBC1D'}}>
                                        <TableRow>
                                             {['Coin', 'Price', '24h Change', 'Market Cap'].map((head)=>(
                                                  <TableCell
                                                       style={{
                                                            color:'black',
                                                            fontFamily:'Montserrat',
                                                            fontWeight:'700'
                                                       }}
                                                       key={head}
                                                       align={head === 'Coin' ? "" : 'right'}
                                                  >
                                                       {head}
                                                  </TableCell>
                                             ))}
                                        </TableRow>
                                   </TableHead>
                                   <TableBody>
                                        {handleSearch()
                                             .slice((page - 1) * 10, (page - 1) * 10 + 10)
                                             .map((row) => {
                                             const profit = row.price_change_percentage_24h > 0;

                                             return (
                                                  <TableRow
                                                       onClick = {() => navigate(`/coins/${row.id}`)}
                                                       // className={classes.rows}
                                                       style={{
                                                                 
                                                       }}
                                                       className='tablerow'
                                                       key={row.name}
                                                  >
                                                       <TableCell 
                                                            component='th' 
                                                            scope='row'
                                                            style={{
                                                                 display : 'flex',
                                                                 gap:15,
                                                                 
                                                            }}
                                                       >
                                                            <div>
                                                            <img 
                                                                 src={row?.image} 
                                                                 alt={row?.name}
                                                                 height='50'
                                                                 style={{marginBottom : 10}} 
                                                                 />
                                                            <div
                                                                 style={{display:'flex', flexDirection : 'column'}}
                                                                 >
                                                                 <span
                                                                      style={{
                                                                           textTransform : 'uppercase',
                                                                           fontSize:20,
                                                                           color:'whitesmoke'
                                                                      }}
                                                                      >
                                                                      {row.symbol}
                                                                 </span>
                                                                 <span
                                                                      style={{color: 'darkgray', fontSize : 15}}
                                                                      >
                                                                      {row.name}
                                                                 </span>
                                                            </div>
                                                       </div>
                                                       </TableCell>

                                                       <TableCell
                                                            align='right' 
                                                            style={{color:'whitesmoke',}}
                                                       >
                                                            {symbol}{' '}
                                                            {numberWithCommas(row.current_price.toFixed(2))}
                                                       </TableCell>
                                                       <TableCell
                                                       align='right'
                                                            style={{
                                                                 color: profit > 0 ? 'rgb(14, 203, 129)' : 'red',
                                                                 fontWeight : 500
                                                            }}
                                                       >
                                                            {profit && '+'}
                                                            {row.price_change_percentage_24h.toFixed(2)}%
                                                       </TableCell>
                                                       <TableCell
                                                            align='right'
                                                            style={{color:'whitesmoke'}}
                                                       >
                                                            {symbol}{''}
                                                            {numberWithCommas(
                                                                 row.market_cap.toString().slice(0, -6)
                                                            )}M
                                                       </TableCell>
                                                  </TableRow>
                                             )
                                        })}
                                   </TableBody>
                              </Table>
                         )
                    }
               </TableContainer>

               <Pagination 
                    count={(handleSearch()?.length/10).toFixed(0)}
                    className='pagination'
                    onChange={(_, value) => {
                         setPage(value)
                         window.scroll(0, 450)
                    }}
               />
          </Container>
    </ThemeProvider>
  )
}

export default CoinsTable
