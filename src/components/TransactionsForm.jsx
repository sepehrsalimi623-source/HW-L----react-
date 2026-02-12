import Alert from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { useExpense } from "../context/Expensecontext";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const TransactionsForm = () => {
  const { addTransaction, categories, addCategory } = useExpense();

  const [newCategory, setnewcategory] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  });

  const handleCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      addCategory(newCategory);
      setFormData({ ...formData, category: newCategory });
      setnewcategory("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.amount || !formData.category) {
      console.log('error');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      console.log('error');
      return;
    }

    const transaction = {
      ...formData,
      amount: formData.type === "expense" ? -Math.abs(amount) : Math.abs(amount),
      amount: amount 
    };

    addTransaction(transaction);
    setFormData({
      title: '',
      amount: '',
      category: '',
      type: '',
      date: new Date().toISOString().split('T')[0]
    });
    setnewcategory('');
  };

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Typography variant="h6" color="textSecondary">
        Add a new transaction
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} lg={6} md={6}>
            <TextField
              value={formData.title}
              fullWidth
              label="transaction name"
              required
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
              }}
            />
          </Grid>

          <Grid item xs={12} lg={6} md={6}>
            <TextField
              fullWidth
              label="Amount"
              value={formData.amount}
              required
              onChange={(e) => {
                setFormData({ ...formData, amount: e.target.value });
              }}
            />
          </Grid>

          <Grid item xs={12} lg={6} md={6}>
            <TextField
              select
              fullWidth
              label="transaction type"
              value={formData.type}
              required
              onChange={(e) => {
                setFormData({ ...formData, type: e.target.value });
              }}
            >
              <MenuItem value="expense">Expense</MenuItem>
              <MenuItem value="income">Income</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} lg={6} md={6}>
            <TextField
              select
              fullWidth
              label="Category"
              value={formData.category}
              required
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
              }}
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} lg={6} md={6}>
            <TextField
              fullWidth
              label="date"
              type="date"
              value={formData.date}
              required
              onChange={(e) => {
                setFormData({ ...formData, date: e.target.value });
              }}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <TextField
                label="add new category"
                value={newCategory}
                size="small"
                onChange={(e) => setnewcategory(e.target.value)}
              />
              <Button
                variant="outlined"
                disabled={!newCategory}
                onClick={handleCategory}
              >
                add
              </Button>
            </Box>
          </Grid>
          
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth 
              size="large"
            >
              save transaction
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default TransactionsForm;