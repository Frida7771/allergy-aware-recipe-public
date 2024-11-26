import React from 'react';
import { List, ListItem, ListItemText, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { Allergen } from '../models/Allergen';
import {Ingredient} from '../models/Ingredient';

interface AllergenListProps {
    allergens: Allergen[];
    onDelete: (allergenId: string) => void;
}

const AllergenList: React.FC<AllergenListProps> = ({ allergens, onDelete }) => {
    return (
        <List>
            {allergens.map((allergen) => (
                <ListItem
                    key={allergen.id}
                    secondaryAction={
                        <IconButton edge="end" onClick={() => onDelete(allergen.id)}>
                            <DeleteIcon color="error" />
                        </IconButton>
                    }
                >
                    <ListItemText primary={allergen.name} />
                </ListItem>
            ))}
        </List>
    );
};

export default AllergenList;
