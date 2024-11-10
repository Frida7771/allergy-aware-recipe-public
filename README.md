# Team Name: ArkNights
## Team Members:
1. Haodong Lyu lyu.haod@northeastern.edu
2. Bo Li li.bo10@northeastern.edu
3. Hanyao Yu yu.hanya@northeastern.edu
4. Ye Wang wang.ye7@northeastern.edu

## Topic: Flavor Lab

## Description:
Flavor Lab is a web-based platform designed for food enthusiasts to share and discover recipes. Users can create an account and manage their profile, allowing them to submit unique recipes with specific ingredients, as well as update or delete their contributions as desired. Additionally, users can browse recipes shared by others, enriching the experience by adding comments or engaging in culinary discussions. Each user has complete control over their personal content, with the ability to manage both their own recipes and comments. The platform promotes a community-driven environment for food lovers to explore, share, and refine culinary ideas.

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

## Required Installation:
HTML, SASS, JavaScript, MongoDB

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/DIHvCS29)

