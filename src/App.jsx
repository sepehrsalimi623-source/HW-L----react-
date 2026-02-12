import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { ExpenseProvider } from './context/UseExpenseProvider'
import TransactionsForm from './components/TransactionsForm'

function App() {


  return (
    <>
    <ExpenseProvider>

    <CssBaseline/>
<Container maxWidth="lg" sx={{mt:4,mb:4}}>
<Box sx={{mb:4, textAlign:'center'}}>

  <Typography variant="h4" component="h1" color='primary'>مدیریت هزینه ها</Typography>

<Typography variant='subtitle1' color='textsecondary'>پیگیری درامد </Typography>

</Box>

<TransactionsForm/>

<Grid container spacing={3}>
<Grid item xs={12} lg={8}> 
{/* <transactionslist/> */}
</Grid>


<Grid item xs={12} lg={4}> 
<Grid container spacing={3} direction="column">


  <Grid item>
<pichart/>
 </Grid>

  <Grid item>
<linechart/> 
 </Grid>


</Grid>
</Grid>





</Grid>


</Container>
    </ExpenseProvider>

    </>
  )
}

export default App
