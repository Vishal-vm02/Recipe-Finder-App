
import React, { useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import { Grid, Container, Typography } from '@mui/material';
import SearchBar from '../components/SearchBar';

function Home() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=10&apiKey=fc411f0605764abca18d2928795ba6cc`
      );
      setRecipes(res.data.results);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} searchRecipes={searchRecipes} />

      <Container sx={{ py: 1, display:"flex", justifyContent:"space-around", alignItems:"center" }}>
        {loading ? (
          <Typography align="center">Loading...</Typography>
        ) : recipes.length === 0 ? (
          <Typography align="center">No recipes found. Try a different search.</Typography>
        ) : (
          <Grid container spacing={3} sx={{ py: 1, display:"flex", justifyContent:"space-around", alignItems:"center" }}>
            {recipes.map((recipe) => (
              <Grid item key={recipe.id} xs={6} sm={4} md={2.4}>
                <RecipeCard recipe={recipe} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <Typography align="center" sx={{ my: 5, fontSize: '0.9rem', color: 'text.secondary' }}>
        &copy; 2025 Recipe Finder App — Built with React & Spoonacular API
      </Typography>
      <p style={{
  fontSize: '0.9rem',
  color: '#333',
  backgroundColor: '#fff3cd',
  border: '1px solid #ffeeba',
  borderRadius: '6px',
  padding: '10px 15px',
  maxWidth: '600px',
  margin: '0 auto',
  textAlign: 'center',
  marginTop: '20px',
  boxShadow: '0 1px 4px rgba(0, 0, 0, 0.05)'
}}>
  ⚠️ This app uses the free Spoonacular API (limit: 50 requests/day).  
  If recipes fail to load, the daily limit may have been reached. Please try again tomorrow.
</p>

    </>
  );
}

export default Home;

{/* <Container sx={{ py: 1, display:"flex", justifyContent:"space-around", alignItems:"center" }}>
  <Grid container spacing={3} sx={{ py: 1, display:"flex", justifyContent:"space-around", alignItems:"center" }}></Grid> */}