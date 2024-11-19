import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        immutable: true
    },
    name: {
        type: String,
        required: true
    },
    amount: {
        type: Number
    },
    unit: {
        type: String
    },
    creator: {
        type: String,
        required: true,
        immutable: true
    },
    allergens: {
        type: [String],
        default: []
    }
});

const IngredientModel = mongoose.model('Ingredient', ingredientSchema);
export default IngredientModel;
