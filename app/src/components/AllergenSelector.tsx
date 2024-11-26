import React from 'react';
import { List, ListItem, ListItemText, Button } from '@mui/material';
import { Allergen } from '../models/Allergen';

interface AllergenSelectorProps {
    allergens: Allergen[];
    onAdd: (allergenId: string) => void;
}

const AllergenSelector: React.FC<AllergenSelectorProps> = ({ allergens, onAdd }) => {
    return (
        <div>
            <h3>Available Allergens</h3>
            <List>
                {allergens.map((allergen) => (
                    <ListItem
                        key={allergen.id}
                        secondaryAction={
                            <Button variant="contained" color="primary" onClick={() => onAdd(allergen.id)}>
                                Add
                            </Button>
                        }
                    >
                        <ListItemText primary={allergen.name} />
                    </ListItem>
                ))}
            </List>
        </div>
    );
};

export default AllergenSelector;
