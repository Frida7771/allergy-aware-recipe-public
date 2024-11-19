import mongoose from 'mongoose';

const allergenSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        immutable: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String
    }
});

const AllergenModel = mongoose.model('Allergen', allergenSchema);
export default AllergenModel;
