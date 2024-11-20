import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true
     },
    amount: { 
        type: Number, 
        required: true 
    },
    unit: { 
        type: String, 
        required: true 
    },
    allergens: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Allergen' 
    }]
});

const Ingredient = mongoose.model('Ingredient', ingredientSchema);
export default Ingredient;
