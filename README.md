# GrocerU
> A grocery inventory app 

## Description
- **Team members**
  - Chloe Gentry
  - Rebecca Gonzalez
  - Samvabi Lamichhane
  - Suvesha Upreti
  - Yasbeth Perez

- **App description**
  - We are building an inventory management app called the GrocerU app.
  - This app tracks a user’s food inventory by syncing it with grocery receipts.
  - It predicts when items will run out and helps plan meals and grocery lists efficiently.
  - The goal is to help users stay organized, reduce food waste, and make meal planning easier.

- **Audience**
  - The primary audience includes individuals or families who want to stay organized with their food inventory.
  - People looking to reduce food waste and simplify grocery planning.
  - Busy individuals who want to streamline meal planning and grocery shopping.
  - Those conscious of managing their food consumption efficiently.

- **Reasoning**
  - We’re building this app to simplify food inventory management and prevent the frustration of buying duplicate items or running out of essentials unexpectedly.
  - The app helps users minimize food waste, save money, and plan meals efficiently by syncing with grocery receipts and predicting when items will run out.
  - We aim to positively impact sustainability efforts and make daily life more convenient for users.

## General Info 
![GrocerU Logo](images/GrocerU-icon.jpg)

## Technologies Used
- [Python](https://www.python.org/)
- [Flask](https://flask.palletsprojects.com/en/3.0.x/)
- [Postman](https://www.postman.com/)
- [SQlite](https://www.sqlite.org/)
- [React](https://react.dev/)
- HTML & CSS


## Features
- **Bare-bones UI:**
    - User dashboard: A bird's eye view of a user's stored grocery information
    - Navigation bar: An area to navigate the app (home, recipe generation page, grocery list page, etc.)
    - Item Management: Users have the ability to manage grocery items with options to add, edit, or review previously entered items.
- **Research Technologies**
    - Research folder: A collection of resources and notes on the implimentation technologies we will be using. 
- **Code Organization**
    - App design & architecture: Plans for code structure and standards/review.
- **Database Management**
    - Database Integration: The app includes a relational database that supports storing, retrieving, and updating grocery items.
- **Back/Front end connection**
    - Facilitation of back/front end synergy: Ensuring API layer logic and database logic support front-end functionality so that we can produce a minimum viable product by end of sprint 1.

## Contributions

**Samvabi**: “Set up the code organization and worked on the front-end of the web application.”

* CP-36-create-flask-templates [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-36?atlOrigin=eyJpIjoiZGY3OWE0ZDI5NTIyNGQwMjk5MjY4MTMxYTk5Nzk2NDAiLCJwIjoiaiJ9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-36-create-flask-templates)  
  * Set up directories and files modeled after flask-email-openai-example  
  * Created Flask templates for layout.html and home.html  
  * Was scrapped because we are using React and not Flask templates   
* CP-37-implement-basic-display-of-grocery [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-37?atlOrigin=eyJpIjoiYTQzZjZmNGRjOTM0NGY0MDk4M2JlZTAxZjMxNmQwMTkiLCJwIjoiaiJ9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-37-implement-basic-display-of-grocery)  
  * Displayed hard-coded grocery items with the following properties: item name, quantity, status, and actions and buttons to edit and delete. Basic Prototype for Inventory page.   
* CP-54-static-to-dynamic [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-54?atlOrigin=eyJpIjoiODc2NjA3ZjAxNDI4NDVhZGFiYzg3YmM2MjYyZjkzOWYiLCJwIjoiaiJ9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-54-static-to-dynamic)  
  * More front-end work, putting the logo image on the Home page.  
* CP-57-implement-react-routing [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-57?atlOrigin=eyJpIjoiYTk5NzY3OTEyNjk1NGIyOTg3M2VhMDI5MjU4YTc3NjEiLCJwIjoiaiJ9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/CP-57-impliment-react-routing)  
  * Created Navbar.js, Home.js, Inventory.js  
  * Now, the front-end actually shows the navigation bar and the different pages.  
* CP-58-add-api-service-file [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-58?atlOrigin=eyJpIjoiZTNkMjI2Y2Y2MzFjNDFhNDgxNjU3NmUyNzZmZGE5Y2QiLCJwIjoiaiJ9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-58-add-api-service-file)  
  * On Chloe’s branch, made changes to Inventory.js to use grocery-API-calls.js and Suvesha’s CRUD endpoints in App.py  
* CP-35-backendfrontendunittest [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-35?atlOrigin=eyJpIjoiMjY0MmI4MWNlNzMxNDNkMTg5YmQwNGFmODExMjVlODQiLCJwIjoiaiJ9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-35-backendfrontendunittest)   
  * Added unit tests for Inventory and groceryAPIcalls  
  * Looking Forward: will add unit tests for backend, currently using Postman for testing the backend