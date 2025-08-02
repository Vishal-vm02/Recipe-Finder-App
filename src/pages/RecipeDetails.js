import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const res = await axios.get(
          `https://api.spoonacular.com/recipes/${id}/information?apiKey=fc411f0605764abca18d2928795ba6cc`
        );
        setRecipe(res.data);
      } catch (error) {
        console.error('Error fetching recipe:', error);
      }
    }

    fetchRecipe();
  }, [id]);

  if (!recipe) return <Typography align="center">Loading...</Typography>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Card>
        <CardMedia
          component="img"
          height="300"
          image={recipe.image}
          alt={recipe.title}
        />
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {recipe.title}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography
            variant="body1"
            sx={{ mb: 3 }}
            dangerouslySetInnerHTML={{ __html: recipe.summary }}
          />

          <Typography variant="h6" gutterBottom>
            Ingredients:
          </Typography>
          <List dense>
            {recipe.extendedIngredients.map((item) => (
              <ListItem key={item.id} disablePadding>
                <ListItemText primary={item.original} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Container>
  );
}

export default RecipeDetails;
