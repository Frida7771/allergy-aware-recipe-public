# INFO 6150 Final Project - Flavor Lab 
## Team Name: ArkNights
## Team Members:
1. Haodong Lyu lyu.haod@northeastern.edu
2. Bo Li li.bo10@northeastern.edu
3. Hanyao Yu yu.hanya@northeastern.edu
4. Ye Wang wang.ye7@northeastern.edu

## Topic: Flavor Lab
## Description
Flavor Lab is a web-based platform designed for food enthusiasts to share and discover recipes. Users can create an account and manage their profile, allowing them to submit unique recipes with specific ingredients, as well as update or delete their contributions as desired. Additionally, users can browse recipes shared by others, enriching the experience by adding comments or engaging in culinary discussions. Each user has complete control over their personal content, with the ability to manage both their own recipes and comments. The platform promotes a community-driven environment for food lovers to explore, share, and refine culinary ideas.

## Video Demo link
https://northeastern-my.sharepoint.com/:v:/r/personal/wang_ye7_northeastern_edu/Documents/Recordings/FlavorLab-Team-ArkNights-Fall2024INFO6150-Demo.mp4?csf=1&web=1&e=rFjEpK&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D
## Object Model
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

## User Stories and Milestones
### Milestone 1: User Management and Authentication
- **User Registration**: As a user, I want to register an account with my basic details so I can access personalized features.
- **User Login**: As a user, I want to log into my account to manage my recipes and comments.
- **Password Management**: As a user, I want to reset my password securely if I forget it.
- **Profile Picture Upload**: As a user, I want to upload a profile picture for personalization.

### Milestone 2: Recipe Management
- **Create Recipe**: As a user, I want to create and save new recipes to my account.
- **Edit Recipe**: As a user, I want to update my recipes so I can keep them accurate.
- **Delete Recipe**: As a user, I want to delete recipes I no longer need.
- **View Recipe Details**: As a user, I want to view all the details of a recipe, including ingredients, steps, and pictures.
- **Search Recipes**: As a user, I want to search for recipes based on keywords or ingredients.

### Milestone 3: Commenting System
- **Add Comment**: As a user, I want to comment on recipes shared by others.
- **Delete Comment**: As a user, I want to delete my comments if they are no longer relevant.

### Milestone 4: Ingredient Management
- **Add Ingredients**: As a user, I want to add ingredients to my recipe, specifying the amount and unit.
- **View Ingredients List**: As a user, I want to see all the ingredients used in a recipe.
- **Allergen Tagging**: As a user, I want to tag ingredients with allergens so others can be informed about potential allergies.

### Milestone 5: Enhanced User Experience and PWA
- **Internationalization Support**: As a user, I want to use the app in multiple languages.
- **PWA Support**: As a user, I want to access the app offline as a Progressive Web App.
- **Improved UX and Small UI Components**: As a user, I want a smooth, intuitive UI with quick navigation.

## Team Roles and User Story Assignment

The user stories for Flavor Lab have been assigned to team members to leverage each individual's skills and balance workload effectively. Below is the breakdown of the assignments:

I've updated the assignment to strictly follow the screenshot you provided. Here’s the revised breakdown:

## Team Roles and User Story Assignment
**Bo Li**
   - Delete an account
   - View recipe for guest and user
   - Delete recipe
   - Delete comments
   - Create allergen

**Ye Wang**
   - Update information of an account
   - Create ingredient
   - Update recipe
   - View comments based on recipe
   - Update ingredient

**Haodong Lyu**
   - Create an account
   - Authentication
   - Create recipe
   - Delete ingredient
   - PWA and Offline Mode (shared with Ye Wang)

**Hanyao Yu**
   - Manage account for administrators
   - Create comments
   - Search recipe
   - Tag an allergen to an ingredient
   - Internationalization (shared with Bo Li)



## REST API Resources

### User Resource (`/api/users`)
- **GET** `/api/users/{userId}`: Retrieve user details by ID (for profile viewing).
- **POST** `/api/users`: Register a new user (handles user signup).
- **PUT** `/api/users/{userId}`: Update user information (for profile updates).
- **DELETE** `/api/users/{userId}`: Delete user account (handles user account removal).

### Authentication Resource (`/api/auth`)
- **POST** `/api/auth/login`: Authenticate user and provide a token (for login).
- **POST** `/api/auth/logout`: End the user session (for logout).
- **POST** `/api/auth/reset-password`: Initiate password reset process (for forgotten password recovery).

### Recipe Resource (`/api/recipes`)
- **GET** `/api/recipes`: Retrieve a list of all recipes (for browsing).
- **GET** `/api/recipes/{recipeId}`: Retrieve specific recipe details by ID (for viewing a recipe).
- **POST** `/api/recipes`: Create a new recipe (for adding new recipes).
- **PUT** `/api/recipes/{recipeId}`: Update an existing recipe (for editing recipes).
- **DELETE** `/api/recipes/{recipeId}`: Delete a specific recipe (for removing recipes).

### Comment Resource (`/api/comments`)
- **GET** `/api/comments/{recipeId}`: Retrieve all comments associated with a specific recipe (for viewing comments).
- **POST** `/api/comments/{recipeId}`: Add a new comment to a specific recipe.
- **DELETE** `/api/comments/{commentId}`: Delete a specific comment.

### Ingredient Resource (`/api/ingredients`)
- **GET** `/api/ingredients`: Retrieve a list of all ingredients (for adding to recipes).
- **POST** `/api/ingredients`: Add a new ingredient (for new ingredient management).
- **PUT** `/api/ingredients/{ingredientId}`: Update ingredient details.
- **DELETE** `/api/ingredients/{ingredientId}`: Delete an ingredient.

### Allergy Resource (`/api/allergies`)
- **GET** `/api/allergies`: Retrieve a list of common allergens (for user awareness).
- **GET** `/api/ingredients/{ingredientId}/allergies`: Retrieve allergens for a specific ingredient (for tagging in recipes).
- **POST** `/api/ingredients/{ingredientId}/allergies`: Tag an ingredient with an allergen.


## Required Installation:
HTML, SASS, express.js,dotenv.js,cors.js,debug.js,mongoose.js,password.js, MongoDB

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/DIHvCS29)

## Assignment 9 
### Overview
This assignment focuses on building REST APIs for the Recipe Sharing Platform, which is part of our final project. The primary goal is to enhance our understanding of Node.js and REST API development. Each team member is responsible for implementing at least one REST API, ensuring a modular structure with proper documentation and adherence to best practices.

The APIs are developed using the Express.js framework, and MongoDB Atlas is used as the persistence layer. The project repository is maintained in GitHub with appropriate version control practices.

### API Implementations
#### Recipe
Recipe API allows users to manage recipes in the platform. This includes creating, reading, updating, and deleting recipes. 

Implementing the Recipe APIs was a valuable learning experience in creating reliable and well-structured RESTful services. One important part of the process was managing immutable fields like id, creator, and creationTime, which cannot be changed after they are set. This ensures that important data stays accurate and consistent. The choice to use MongoDB's _id field as the recipe ID made it easy to work with the database while converting it to a simple id in responses for better clarity. 
## Run instructions
1. **Setup .env** add .env file to server folder, .env should contain application port and MongoDB connection string
   
2.  **Run project** `cd` to server folder and run  `node server.js`
   
3. **Test** Using postman collection in `docs/postman`

## Assignment 10
### Overview
This assignment focuses on implementing the user interface for select use cases of the Recipe Sharing Platform, a critical part of our final project. The primary objective is to enhance our understanding of React.js and front-end development, integrating backend REST APIs for seamless data persistence and interactivity.

We will utilize modern front-end tools and libraries to create a responsive and interactive UI. Each team member is responsible for developing specific UI components, ensuring modularity, reusability, and adherence to React.js best practices.

### Front End Implementation
#### Recipe
Users can add recipe from Home page using the + sign at the bottom right of the page. A pop up window will appear and user can add information of the recipe. By clicking recipe card on home page, users get into a detailed page of a recipe. On this page, users can view the rating,ingredients, Steps of the recipe. They can also choose to update the recipe or delete the recipe using the bottom at the end of recipe page. If the choose to edit the recipe, a diaglog component will appear from the right side of the viewport to guide the user through the update process. If a recipe is deleted, user will be navigated back to the previous page.

## Run Instructions
1. At project root, `npm run install-all`
2. At project root, `npm start`
