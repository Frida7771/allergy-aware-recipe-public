import React, { useState, useEffect } from 'react';
import { FormControl, InputLabel, Select, MenuItem, Button } from '@mui/material';

interface Allergen {
  id: string;
  name: string;
}

interface AllergenSelectorProps {
  allergens: { _id: string; name: string }[]; // 接收的原始数据
  onAdd: (allergenId: string) => void;
}

const AllergenSelector: React.FC<AllergenSelectorProps> = ({ allergens: rawAllergens, onAdd }) => {
  const [allergens, setAllergens] = useState<Allergen[]>([]);
  const [selectedAllergen, setSelectedAllergen] = useState<string>('');

  // 转换 _id 为 id
  useEffect(() => {
    const transformedAllergens = rawAllergens.map((allergen) => ({
      id: allergen._id, // 将 _id 转换为 id
      name: allergen.name,
    }));
    setAllergens(transformedAllergens);
  }, [rawAllergens]);

  const handleAdd = () => {
    if (selectedAllergen) {
      console.log('Added allergen:', selectedAllergen);
      onAdd(selectedAllergen);
      setSelectedAllergen(''); // 重置选择
    }
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="allergen-select-label">Select Allergen</InputLabel>
      <Select
        labelId="allergen-select-label"
        value={selectedAllergen || ''} // 默认值
        onChange={(e) => setSelectedAllergen(e.target.value)} // 更新选中值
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
