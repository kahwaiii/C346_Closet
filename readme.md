# ClosetMate – My Digital Wardrobe

## App Name

**ClosetMate**

## Brief Description

ClosetMate is a digital wardrobe mobile application developed using React Native. It is designed to help users organise their clothing, keep track of their wardrobe value and create personalised outfit combinations.

Users can add, edit and delete clothing across four categories: Tops, Bottoms, Dresses and Shoes. The application also provides search, filtering, sorting and favourite functions to make wardrobe management more convenient.

AsyncStorage is implemented to ensure that clothing information and saved outfits remain available even after the application is closed.

## Features Highlight

### Basic Features

| Feature | Description |
|---|---|
| Clothing List | Displays clothing using SectionList across four categories. |
| Add Clothing | Allows users to add new clothing to their wardrobe. |
| Edit Clothing | Allows users to update existing clothing information. |
| Delete Clothing | Allows users to remove clothing with a confirmation message. |
| Wardrobe Value | Calculates the total number of clothing items and their overall value. |
| Image Display | Supports both local and online clothing images. |
| Navigation | Allows users to navigate between five application screens. |
| Data Persistence | Uses AsyncStorage to save and retrieve wardrobe information and saved outfits. |

### Additional Features

#### 1. Input Validation

Ensures that required fields are completed and valid prices are entered before adding or editing clothing. An Alert message is displayed when invalid information is entered.

**Concepts applied:** If statements, logical operators, trim() and Alert.

#### 2. Search Clothing

Allows users to search for clothing by name or brand. The clothing list updates automatically according to the search keyword.

**Concepts applied:** TextInput, useState, filter(), includes() and toLowerCase().

#### 3. Category Filter

Allows users to filter clothing according to Tops, Bottoms, Dresses or Shoes.

**Concepts applied:** Picker, useState and filter().

#### 4. Colour Filter

Allows users to filter clothing according to their preferred colour. Users can combine the category and colour filters to find specific clothing.

**Concepts applied:** Picker, filter() and logical operators.

#### 5. Price Sorting

Allows users to arrange clothing prices from low to high or high to low within each category.

**Concepts applied:** Picker, useState and sort().

#### 6. Favourites

Allows users to mark or unmark clothing as favourites by pressing the heart icon. Users can also display only their favourite clothing.

**Concepts applied:** Boolean values, NOT operator, ternary operator, FontAwesome6 and AsyncStorage.

#### 7. Spending Bar Chart

Displays the wardrobe value breakdown across different clothing categories. The width of each bar represents the category's percentage of the total wardrobe value.

**Concepts applied:** Nested for loops, mathematical calculations, View components and dynamic styling.

#### 8. Saved Outfits

Allows users to select multiple clothing items and save them as personalised outfit combinations. Clothing is arranged vertically according to its category to help users visualise the outfit.

Users can also view and delete their saved outfits.

**Concepts applied:** useState, arrays, includes(), filter(), map(), spread operator, Flexbox and AsyncStorage.

## Screenshots of App

### Home Screen
*Insert screenshot here.*
Displays the wardrobe overview, clothing categories, navigation buttons and clothing information.
![Screenshot_1796499204.png](image/Screenshot_1796499204.png)
![Screenshot_1796499216.png](image/Screenshot_1796499216.png)
![Screenshot_1796499220.png](image/Screenshot_1796499220.png)
![Screenshot_1796499225.png](image/Screenshot_1796499225.png)

### Add Clothing Screen and Input Validation
*Insert screenshots here.*
Allows users to add clothing and displays error messages when invalid information is entered.
![Screenshot_1796499275.png](image/Screenshot_1796499275.png)
![Screenshot_1796499282.png](image/Screenshot_1796499282.png)

### Edit and Delete Clothing
*Insert screenshots here.*
Allows users to update clothing information or remove unwanted clothing.
![Screenshot_1796499294.png](image/Screenshot_1796499294.png)
![Screenshot_1796499301.png](image/Screenshot_1796499301.png)

### Search Clothing
*Insert screenshot here.*
Displays clothing that matches the user's search keyword.

### Category and Colour Filters
*Insert screenshots here.*
Displays clothing based on the selected category and colour.
![Screenshot_1796499255.png](image/Screenshot_1796499255.png)
![Screenshot_1796499258.png](image/Screenshot_1796499258.png)

### Price Sorting
*Insert screenshot here.*
Arranges clothing according to its price.
![Screenshot_1796499265.png](image/Screenshot_1796499265.png)

### Favourites
*Insert screenshot here.*
Displays clothing marked as favourites.
![Screenshot_1796499237.png](image/Screenshot_1796499237.png)

### Wardrobe Summary and Spending Bar Chart
*Insert screenshot here.*
Displays the total wardrobe value, clothing quantity and spending breakdown.
![Screenshot_1796499380.png](image/Screenshot_1796499380.png)
![Screenshot_1796499385.png](image/Screenshot_1796499385.png)

### Saved Outfits
*Insert screenshots here.*
Allows users to create, save and view personalised outfit combinations.
![Screenshot_1796499389.png](image/Screenshot_1796499389.png)
![Screenshot_1796499393.png](image/Screenshot_1796499393.png)
![Screenshot_1796499395.png](image/Screenshot_1796499395.png)
![Screenshot_1796499399.png](image/Screenshot_1796499399.png)


## Demo Video
**Demo Video Link:**
https://drive.google.com/file/d/1YOI1ripQf3dTWJn1y1C7vY7Izsu4TYFT/view?usp=sharing