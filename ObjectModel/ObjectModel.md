```mermaid
---
title: FlavorLab Class Diagram
---
classDiagram
    class User {
        +string id "Unique identifier, auto-generated"
        +string username "Unique, required"
        +string firstName
        +string lastName
        +string password "Stored securely, hashed"
        +string role "Roles: user, administrator, guest, moderator"
        +string picture "Profile picture"
        +createRecipe()
        +writeComment()
        +addIngredient()
    }

    class Recipe {
        +string id "Unique identifier, auto-generated"
        +string name "Required"
        +string steps "Detailed cooking instructions"
        +string picture "Image associated with the recipe"
        +datetime creationTime "Auto-generated at creation"
        +datetime lastModifiedTime "Auto-updated on edit"
        +addComment()
        +addIngredient()
    }

    class Comment {
        +string id "Unique identifier, auto-generated"
        +string content "Text of the comment"
        +datetime createdTime "Auto-generated at creation"
    }

    class Ingredient {
        +string id "Unique identifier, auto-generated"
        +string name "Name of ingredient"
        +float amount "Quantity needed"
        +string unit "Unit of measurement"
        +tagWithAllergen()
    }

    class Allergen {
        +string id "Unique identifier, auto-generated"
        +string name "Name of allergen"
    }

    %% Associations
    User "1" --> "0..*" Recipe : "creates"
    User "1" --> "0..*" Comment : "writes"
    User "1" --> "0..*" Ingredient : "adds"
    Recipe "1" --> "0..*" Comment : "has"
    Recipe "1" --> "0..*" Ingredient : "contains"
    Ingredient "1" --> "0..*" Allergen : "tagged with"
```