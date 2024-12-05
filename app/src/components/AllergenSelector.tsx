import React, { useState } from 'react';
import { FormControl, InputLabel, Select, MenuItem, Button } from '@mui/material';
import { Allergen } from '../models/Allergen';

interface AllergenSelectorProps {
  allergens: Allergen[];
  onAdd: (allergenId: string) => void;
}

const AllergenSelector: React.FC<AllergenSelectorProps> = ({ allergens, onAdd }) => {
  const [selectedAllergen, setSelectedAllergen] = useState<string>('');

  const handleAdd = () => {
    if (selectedAllergen) {
      onAdd(selectedAllergen);
      setSelectedAllergen('');
    }
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="allergen-select-label">Select Allergen</InputLabel>
      <Select
        labelId="allergen-select-label"
        value={selectedAllergen}
        onChange={(e) => setSelectedAllergen(e.target.value)}
      >
        {allergens.map((allergen) => (
          <MenuItem key={allergen.id} value={allergen.id}>
            {allergen.name}
          </MenuItem>
        ))}
      </Select>
      <Button
        variant="contained"
        color="primary"
        style={{ marginTop: '10px' }}
        onClick={handleAdd}
      >
        Add Allergen
      </Button>
    </FormControl>
  );
};

export default AllergenSelector;
