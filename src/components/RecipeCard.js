
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Typography
} from '@mui/material';

function RecipeCard({ recipe }) {
  const navigate = useNavigate();

  return (
    <Card sx={{ width:"250px"}}>
      <CardMedia
        sx={{ height: 140 }}
        image={recipe.image || 'https://via.placeholder.com/300x200?text=No+Image'}
        title={recipe.title}
      />
      <CardContent>
        <Typography gutterBottom variant="body1" fontWeight="bold" component="div">
          {recipe.title.length > 50 ? recipe.title.slice(0, 50) + '...' : recipe.title}
        </Typography>
      </CardContent>
      <CardActions>
        <Button variant="contained" size="small" onClick={() => navigate(`/recipe/${recipe.id}`)}>
          View Recipe
        </Button>
      </CardActions>
    </Card>
  );
}

export default RecipeCard;
