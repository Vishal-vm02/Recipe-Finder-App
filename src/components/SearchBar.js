
import { Box, Typography, InputBase, Button, Paper } from '@mui/material';

function SearchBar({ query, setQuery, searchRecipes }) {
  return (
    <Box
      sx={{
        backgroundColor: '#0d3d72',
        borderRadius: 4,
        padding: 4,
        textAlign: 'center',
        maxWidth: '700px',
        margin: 'auto',
        mt: 5
      }}
    >
      <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold', mb: 2 }}>
        Recipe Finder
      </Typography>

      <Paper
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          searchRecipes();
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          // borderRadius:10,
          overflow: 'hidden',
          boxShadow: 0,
          // backgroundColor: '#fdf6ee',
          maxWidth: 500,
          mx: 'auto'
        }}
      >
        <InputBase
          placeholder="Search for recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ pl: 3, flex: 1, fontSize: '1rem' }}
        />
        <Button
          type="submit"
          variant="contained"
          sx={{
            // borderRadius: 50,
            px: 4,
            py: 1.5,
            backgroundColor: '#ffa600',
            color: '#000',
            fontWeight: 'bold',
          }}
        >
          Search
        </Button>
      </Paper>
    </Box>
  );
}

export default SearchBar;
