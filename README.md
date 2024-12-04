# GrocerU  
> **A grocery inventory app**  

---

## Table of Contents
- [Description](#description)
- [Team Members](#team-members)
- [App Overview](#app-overview)
- [Audience](#audience)
- [Purpose](#purpose)
- [Technologies](#technologies)
- [Features](#features)
- [Sprint 1](#sprint-1)
- [Sprint 2](#sprint-2)


---
<a name="description"></a>

## Description

GrocerU is an inventory management app designed to streamline food organization by syncing with grocery receipts. It tracks food inventory, predicts when items will run out, and assists with meal planning and grocery lists to help users stay organized, reduce waste, and simplify grocery shopping.

---

![GrocerU Logo](images/GrocerU-icon.jpg)

---

<a name="team-members"></a>

## Team Members
- **Chloe Gentry**
- **Rebecca Gonzalez**
- **Samvabi Lamichhane**
- **Suvesha Upreti**
- **Yasbeth Perez**

---

<a name="app-overview"></a>

## App Overview

GrocerU is designed to:
- Track users’ food inventory in real time by syncing with grocery receipts.
- Provide insights into when items are expected to run out.
- Assist in planning meals and generating efficient grocery lists.
- Help users manage food resources, stay organized, and make meal planning easy.

---

<a name="audience"></a>

## Audience
- Individuals or families who want to stay organized with their food inventory.
- People looking to reduce food waste and simplify grocery planning.
- Busy individuals who want to streamline meal planning and grocery shopping.
- Those conscious of managing their food consumption efficiently.

---
<a name="purpose"></a>

## Purpose

We developed GrocerU to make food inventory management simple and prevent frustrations such as buying duplicate items or running out of essentials unexpectedly. By minimizing food waste, saving money, and improving meal planning, GrocerU also contributes to sustainability and makes daily life more convenient for users.

---
<a name="technologies"></a>

## Technologies Used
- [Python](https://www.python.org/)
- [Flask](https://flask.palletsprojects.com/en/3.0.x/)
- [Postman](https://www.postman.com/)
- [SQlite](https://www.sqlite.org/)
- [React](https://react.dev/)
- HTML & CSS

---
<a name="features"></a>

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

---
<a name="sprint-1"></a>

## Sprint 1 

**Contributions:**

**Suvesha**: **“Conducted initial research on React data handling and Docker setup, focusing mainly on API and database connection, tested endpoints using Postman, and implemented full CRUD functionality with comprehensive error handling.”



* CP-38 Implement Add Item Form [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-38) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/60d49362ec63c0d4cbba334030c3a8b82ca864e1/Homepage/additem.js?at=feature%2FCP-38-implement-add-item-form)
* CP-7 Learn how to capture form data [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/issues/CP-7?jql=project%20%3D%20%22CP%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/521edb04f0f165b8eb877c644429e479bee7985d/Research/FormData.md?at=feature%2FCP-7-learn-how-to-capture-form-data)
* CP-51 Set Up Docker file template for Grocery App [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-51) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/b87df360d860530a243cd88334ec04ab6ed4c2ed/?at=feature%2FCP-51-set-up-docker-environment-for-groc)
* CP- 59 Connect React Frontend to SQLite Database (Backend via Flask) [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-59) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/3e69e6ebfc13965fdf25be8a68ccdf1af394b5df/backend/?at=feature%2FCP-59-connect-react-frontend-to-sqlite-d)
* CP-46 Design & implement CRUD endpoints[ Jira Bitbucket](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-46)
* CP-47 Test API endpoints on Postman [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-47) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/2573abd24ba4040bfea9bc0b82556d203b04e2dc/backend/dummydata.json?at=feature%2FCP-47-test-api-endpoints-on-postman)
* CP- 48 Implement informative error handling & messaging [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-48) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/dec1ae1d9f78ec799eb30bda9fda94b5f6cb1343/backend/?at=feature%2FCP-48-implement-informative-error-handli)

**Rebecca**: “Conducted initial research on SQLite3 database of choice, focusing mainly on implementing a simple database schema and connection to database”



* CP-6 Learn how to create database schema [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-6-learn-how-to-create-database-schema)
    * Documentation regarding schema in relation to desired database 
* CP-61 Implement database schema [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-61-implement-database-schema-within-d)
    * Contains merged files for readability and easier implementation of connection with backend per Suvesha 
* CP-21 Create/initialize SQLite file [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-21-create-initialize-sqlite-file)
    * Creation of very simple data tables to capture beginning data (User & Items) 
* CP-18 Design Database Schema [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-18-design-database-schema)
    * Overview of potential database make-up 
* CP-25 Write python script to establish connection with existing database [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/CP-25-write-python-script-to-establish-c)
    * Simple query script that pulls data from sql file within schema tables

**Yasbeth**: “Researched UML diagram to direct the functionality of the program, implemented navigation bar, and set up functionality for grocery list page”



* CP-11-uml-diagrams [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-11) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/936c32a88b226d4ad301654a696518de4ba788dc/Research/UML%20Diagram.png?at=feature%2FCP-11-uml-diagrams)
    * Added for research folder.
    * Provided insight on the overall connection of frontend and backend.
* CP-22-checkbox-on-each-item-to-add-to-li [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-22) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-22-checkbox-on-each-item-to-add-to-li)
    * Set up functions to make it possible for users to press a checkbox when selecting items in their grocery list (this feature was tested with dummy code.)
    * For Sprint 2: looking forward to implementing store API links to be able to view checkboxes with items next to them.
* CP-34-implement-nav-bar-functionality [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-34) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-34-implement-nav-bar-functionality)
    * Green navigation bar was added in css file.
    * Links to other page tabs were created (for grocery list and recipes.)
* CP-41-item-categorization [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-41) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-41-item-categorization)
    * Made it possible for grocery list feature to filter out items between grains, produce, dairy, and frozen foods (was tested with dummy code that was not pushed.)
    * For Sprint 2: Once we implement store APIs we intend to have the functionality of this feature be visible soon.
* CP-44-integrate-validation-for-api-reque [Jira](https://cs3398-cardassians-f24.atlassian.net/browse/CP-44) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-44-integrate-validation-for-api-reque)
    * Functions were added to check for the length of item names and the length of the category typed in by users.

**Samvabi**: “Set up the code organization and worked on the front-end of the web application.”



* CP-36-create-flask-templates [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-36-create-flask-templates)
    * Set up directories and files modeled after flask-email-openai-example
    * Created Flask templates for layout.html and home.html
    * Was scrapped because we are using React and not Flask templates 
* CP-37-implement-basic-display-of-grocery [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-37-implement-basic-display-of-grocery)
    * Displayed hard-coded grocery items with the following properties: item name, quantity, status, and actions and buttons to edit and delete. Basic Prototype for Inventory page. 
* CP-54-static-to-dynamic [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-54-static-to-dynamic)
    * More front-end work, putting the logo image on the Home page.
* CP-57-implement-react-routing [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/CP-57-impliment-react-routing)
    * Created Navbar.js, Home.js, Inventory.js
    * Now, the front-end actually shows the navigation bar and the different pages.
* CP-58-add-api-service-file [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-58-add-api-service-file)
    * On Chloe’s branch, made changes to Inventory.js to use grocery-API-calls.js and Suvesha’s CRUD endpoints in App.py
* CP-35-backendfrontendunittest [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/CP-35-backendfrontendunittest) 
    * Added unit tests for Inventory and groceryAPIcalls
    * Looking Forward: will add unit tests for backend, currently using Postman for testing the backend

**Chloe:** “Containerized development environment using Docker. Implemented a React skeleton, and facilitated the connection between front & backend.”



* CP-58-add-api-service-file [Jira](https://bitbucket.org/%7B%7D/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-58-add-api-service-file) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-56-create-basic-react-structure-for-d)
    * Create frontend API calls to use in react components.
* CP-56-create-basic-react-structure-for-d [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-58) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-58-add-api-service-file)
    * Create a react skeleton to test Docker node startup.
* CP-52-set-up-local-development-environment [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-52) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-52-set-up-local-development-environme)
    * Create Docker files for backend and frontend, create docker compose file to startup both containers with one command. 
* CP-50-compare-contrast-database-provider[ Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-50) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-50-compare-contrast-database-provider)
    * Figure out which database to use.
* CP-9-learn-to-set-up-local-development-e [Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-9) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/CP-9-learn-to-set-up-local-development-e)
    * Research ways to standardize the local dev environment for teams.
* CP-23-include-sqlite-file-in-docker-file[Jira](https://cs3398-cardassians-f24.atlassian.net/jira/software/projects/CP/list?selectedIssue=CP-23) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/CP-23-include-sqlite-file-in-docker-file)
    * Mount sqlite file in the docker container to persist data.

**Report:**

![Sprint 1 Burnup](images/sprint1burnup.jpg)

**Next Steps : Sprint 2**

Additional Features, Tests, Bug Fixes



* User login feature!
* Fix the bug that requires refreshing when saving after editing
* UI: Design Figma for all pages and start implementing the design 
* Grocery List Feature: user is able to manually add items from the inventory to the grocery list; integrate an API that calculates when items are running low (based on use and when the user bought it)
* Receipt Scanning Feature: note date of purchase, parse for item name, quantity and input into inventory 

**Retrospective**

**<span style="text-decoration:underline;">What Went Well?</span>**

<span style="text-decoration:underline;">Team Consensus: </span>



* We had a minimum viable product, with the backend and frontend connected and working before our demo.
* We communicated well as a group. Each of us kept the others updated on what we were working on individually and if we needed support. 
* Our stand up and demos went well – we were able to present our ideas to the class well.
* We were able to decide which technologies to use and how they all fit in together and implement them. 

<span style="text-decoration:underline;">Individual thoughts:</span>



* **Chloe:** “I learned a lot about Docker and used it to standardize our development process across 5 machines. By the end of this sprint, I had containerized our application which will help with both development and deployment. I was also able to work with the back/frontend connection and ensure that the back and frontend were communicating properly.”
* **Samvabi:** “I got to incorporate what I have learned from my classes into setting up the foundations of this project (flask example from this class, code organization from OOP, HTML/CSS, React from Internet Software Development).
* **Suvesha:** “I learned in-depth about API handling, database management, and how to build an app that takes user input, processes it through the backend, and stores it in a database.”
* **Rebecca:** “I got to set up the initial database and base-level connection between the backend and db from what I learned through my research regarding SQLite3. This includes understanding the SQL shell, creating a database schema, and implementing a simple python script for connection” 
* **Yasbeth: **“I was able to relearn how to work with HTML/CSS, learned how to use Docker/WSL, and learned a bit about using store APIs to be able to link to the site which I am excited to look into more for the next sprint. Working more with Python has also been very nice since I haven’t had much experience with it until this semester.”

**<span style="text-decoration:underline;">What Might Be Impeding Us from Performing Better?</span>**

<span style="text-decoration:underline;">Team Consensus: </span>



* When we have dependencies, like one person’s work relies on the others’, communicate with each other and work together. So like breaking up our group into even smaller groups for specific tasks. 

<span style="text-decoration:underline;">Individual thoughts: </span>



* **Chloe**: “ I can narrow the scope of my work now that we have the bones of the project (file structure, dev environment, and back/frontend connection). I will now work more modularly and focus on adding specific features instead of bouncing between front and backend.”
* **Samvabi** : “I can dedicate more time on a daily basis to the project. I usually do a chunk of work in one day rather than working a little bit every day, which is something I can work on. You will know I am doing this because I usually send a report of what I have worked on to update my team. The frequency of my updates will increase.”
* **Suvesha**: "I will  consistently dedicate time each week to the project, even with exams. I'll set aside specific hours to make progress and provide regular updates on my work.I will engage more actively in discussions and share my insights during meetings, so the team can see my involvement.”
* **Rebecca**: “I too, would like to dedicate 30 minutes to an hour everyday to my tasks. As well as taking on more “high-level” challenges in relation to the project”
* **Yasbeth**: “I want to shift more focus on working on this. I tend to work on a different assignment for different classes each day but I’m hoping to try to squeeze in some time to look over what we have to do for the website daily. I’m also hoping that now that I have a better idea of how to use the technologies we are using to work on this project things will go more smoothly on my end.”

---
<a name="sprint-2"></a>

## Sprint 2 
**Contributions:**

**Samvabi:** “Worked on Login Functionality: Register, Session Management, and Route Management. Refactored app.py into routes, services, and utils for better organization. Shelf Life Work: Could not find an API for shelf life, Created a location field to give shelf life recommendations based on where an item is located,  Using Foodkeeper Data to return shelf life information.”

* SCRUM-79 User Registration [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/824bcaa64dba381b5b51742630735fabe2548f85/?at=feature%2FSCRUM-79-user-registration)  
* SCRUM-82 Session Management [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/54c68783d649c8223ade7e946c7fcdba1ffd2777/?at=feature%2FSCRUM-82-session-management)  
* SCRUM-103 Refactor app.py [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/00963553ea68adda6fb5b81c4515dba982e27f8f/?at=feature%2FSCRUM-103-refactor-app.py)  
* SCRUM-72 Research: Shelf Life API and Use of Datasets [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/b72dd3a63f4d22ec340f93c143412d25e7f51be1/?at=feature%2FSCRUM-72-research-api-integration-shelf-)  
* SCRUM-85 Route Protection [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/964a11e59a4a1f819d04b0a1dc75fb1542d3965e/?at=feature%2FSCRUM-85-route-protection)  
* SCRUM-87 Location Task, Prerequisite for Shelf Life API [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/470030a4cd530e63e803b46fc08a364806374b0d/?at=feature%2FSCRUM-87-location)  
* SCRUM-73 Shelf Life API Integration [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/fed67e5c5ec1395b20208fc4cba10996b839892e/?at=feature%2FSCRUM-73-shelf-life-api-integration) 


**Rebecca**: “Enhanced our app’s user interface, database functionality, and layout structure. Developed Figma designs for the inventory, grocery list, and recipe pages, added a Favorites sidebar for saved recipes, and designed Clementine the Cook as a user-friendly mascot\! Streamlined item categorization with a drop down linked to the database and implemented recipe-saving functionality in the recipe book. Additionally, I used CSS grid and flexbox for responsive page layouts, creating a more cohesive and accessible experience.”

* SCRUM-75 Figma for inventory, grocery list, and recipes [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-75-figma-for-each-page)  
* SCRUM-93 Database Logic for Recipe Book, Save recipes [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-93-database-logic-for-recipe-book)  
* SCRUM-99 Add Favorite sidebar feature that contains saved recipes [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-99-add-save-button-and-favorites-v)  
* SCRUM-69 Change manual entry of categories to dropdown, Connect categorization code to database [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-69-change-manual-entry-of-categori)   
* SCRUM-76 Broad layouts for each page (using css grid or flexbox) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-76-broad-layouts-for-each-page-usi)  
* SCRUM-95 Design Clementine the Cook [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-95-design-clementine-the-cook)


**Suvesha:** The SCRUM tasks are focused on enhancing the grocery app’s functionality and user experience. The grocery list page design will be implemented, and connections to a recipe generator API and SQLite database will be established. Item state management, sorting by category or availability, and a manual form for adding items are added. A bug causing a refresh issue when adding or editing the first item will be fixed. Additionally, items will be moved from inventory to the grocery list for streamlined management.

* **SCRUM-78** \- Implement grocery list page design [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-78?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/SCRUM-78-implement-grocery-list-page-des/)  
* **SCRUM-90** \- Write API calls to recipe generator API [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-90?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/40af9160cf292c9e13a956a41b103074dc80e731/?at=feature%2FSCRUM-90-write-api-calls-to-recipe-gener)  
* **SCRUM-91** \- Bug: Add a new item (first item) or edit an item, need to refresh [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-91?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/SCRUM-91-bug-add-new-item-first-item-or-/)  
* **SCRUM-74** \- Item State Entry [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-74?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/SCRUM-74-item-state-entry/)  
* **SCRUM-98** \- Sort Feature Based on Categorization or Availability [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-98?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/SCRUM-98-sort-feature-based-on-categoriz/)  
* **SCRUM-101** \- Setup API and Database for Grocery List Functionality [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-101?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/377cbabbd660f605201e841e93bd5ecd3bed4842/?at=feature%2FSCRUM-101-setup-api-and-database-for-gro)   
* **SCRUM-68** \- Add items to the grocery list from the grocery list page (manual form) [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-68?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/SCRUM-68-add-items-to-grocery-list-from-/)  
* **SCRUM-67** \- Move from inventory to grocery list [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-67?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/src/4fea3130aa672565ebaeb1bc30b1a7d15c404455/?at=feature%2FSCRUM-67-move-from-inventory-to-grocery-)

**Chloe:** My work for this sprint included lots of login tasks- working with Samvabi, we implemented the session management and authentication for our application. Additionally, I worked on an email-based password recovery feature. I also wanted to take on some UI work in this sprint, so I designed the landing page, header, and inventory page. 

* SCRUM-86 Change login view/navigation [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/SCRUM-86-change-login-view-navigation)  
* SCRUM-77 Implement inventory page design [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-77-implement-inventory-page-design)  
* SCRUM-80 User Login  [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-80-user-login)  
* SCRUM-83 Database Setup for User Authentications [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-83-database-setup-for-user-authent)  
* SCRUM-102 Create logout component [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-102-create-logout-component)  
* SCRUM-84 Implement Login Page Design [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-84-implement-login-page-design)  
* SCRUM-97 Password recovery [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-97-password-recovery) 


**Yasbeth:** For this sprint, I was able to implement for users to be able to register with their first and last name and for the program to be able to display custom messages for users in webpages and to display their registration information in the profile tab that I created and there is a time limit that is placed when a user fails to login to their account too many times. Added the checkbox feature for the grocery list page for users to eventually be able to transfer items to their inventory from the grocery list page. Lastly, for the recipes page, I was able to make the UI more visually appealing and was able to add a feature where when users hover over a link they are shown a preview of the recipe links that are generated.

* feature/SCRUM-70-check-off-item-functionality [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-70-check-off-item-functionality?dest=main) | [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-70)  
* feature/SCRUM-94-implement-recipe-page-design [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-94-implement-recipe-page-design) | [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-94)  
* feature/SCRUM-92-categorization-breakfast-dinner [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-92-categorization-breakfast-dinner) | [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-92)  
* feature/SCRUM-96-login-limit [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-96-login-limit) | [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-96)  
* feature/SCRUM-89-customized-message [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-89-customized-message) | [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-89)  
* feature/SCRUM-81-account-settings-optional-if-us [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-81-account-settings-optional-if-us) | [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-81)

**Report:**  
![Sprint 1 Burnup](images/sprint2burnup.jpg)

**Next Steps : Sprint 3**

* Continue working on shelf life and making it work for more products   
* Receipt scanning feature: get items from receipt, add to inventory (Note date of purchase, parse for item name, quantity and input into inventory)  
* Gather insights for home page and design home page  
* Automatic categorization of items  
* Fix UI bugs

**Retrospective**

**What Went Well?**

Team Consensus: 

* Communication within the team was strong, with everyone keeping each other updated and offering support.  
* We learned to manage merge conflicts effectively by rebasing a branch of the main branch and maintaining a clean project history.  
* We learned more about the way we work and set up the tasks, because we made changes to the tasks and estimates throughout the sprint. We are better prepared to set up the tasks for Sprint 3\!  
* We improved the UI and added features like a recipe generator that lets users move items from the grocery list to the inventory, along with login functionality.

Individual thoughts:

* **Samvabi**: “This sprint was challenging because I got to get my hands dirty with a lot more than I did last sprint. I think I got to get a taste of every part of our app this sprint since I was working with the backend and database, especially when I was refactoring. Shelf life was challenging and it’s something I will continue looking at next sprint. Overall, a rewarding experience because I learned a lot.”  
* **Suvesha:** “I learned a lot during this sprint\! The setup of the React data handling and Docker was great. The front-end connection to the SQLite database through the Flask API was challenging but rewarding; it was fun to see how the CRUD operations worked with error handling. Testing the API with Postman and designing the page for the grocery list with features such as state management of items and sorting was very satisfying. Working in the recipe generator API was creative; a bug fixed, adding or editing items, gave more power to my problem-solving skills. All in all, it has been a rewarding and enjoyable sprint\!”  
* **Rebecca:** “This sprint was definitely a hands-on experience, and I felt like I got to dive into almost every part of our app\! I have gained experience with various components that I’ve never worked with before. Working on everything from backend database logic for the recipe book to designing the inventory and grocery list layouts in Figma was both challenging and fun.”   
* **Chloe:** “This sprint was more challenging than the first, because we all had a lot more moving parts which depended on others’ code. With that said, we really improved on operational things like pull requests, merging, and solving conflicts between each other's code.”  
* **Yasbeth:** “This sprint was a learning experience and it was tough but it was nice being able to get a better understanding of concepts I hadn’t touched on before like backend/frontend connection. We were able to decently manage to work with each others on our own tasks even though they were set up a bit messy. We were able to better get somewhat of an idea on how to be able to work with Gitkraken to be able to get our tasks merged into development. I felt that we got a decent amount of functionality ”

**What Might Be Impeding Us from Performing Better?**

Team Consensus: 

* Workload from other classes and difficulty meeting regularly.  
* Lack of thorough planning creates confusion regarding sprint goals leading to mid-sprint updates on tasks  
* Balancing multiple commitments restricts our available time for the project  
* Unclear task responsibilities stop us from working effectively because we don’t know who should do what.

Individual thoughts: 

* **Samvabi**: “I think we should have spent more time collaborating on creating the tasks and splitting them up so that we did not have to make as many changes throughout the sprint. Like Suvesha, I also had a hard time balancing my classes with midterms and just the course load of this semester being the most intense it’s ever been for me. To improve, I am going to spend more time with everyone in the group setting up the stories and tasks and making sure everyone understands what each task entails.”  
* **Suvesha**: “Time constraints from other classes are impacting my progress. To improve, I’ll set aside specific hours each week for the project and provide regular updates, even during exams. We should also divide tasks to minimize conflicts, allowing one person to finish before another starts, which will make rebasing smoother and reduce merge issues.”  
* **Rebecca:** "Balancing this project with my other coursework, especially during midterms, was a challenge. I found myself needing more time to integrate my tasks—like implementing the recipe book's database logic—with the team's evolving requirements. Going forward, I’d like to focus on better task coordination within our group, so dependencies are clearer and fewer last-minute adjustments are needed.”  
* **Chloe:** “I think we need to improve everyone’s cross-functional understanding so that we can mitigate merge conflicts. I feel like we ran into a lot of problems this sprint where someone would write code which didn’t take into consideration what the code was going to be working together with, which would cause everything to break. Also, I think we need to work more consistently so that we have time to fix things when they break.”  
* **Yasbeth:** “I think we need to be sure we have a better understanding on how to work with Gitkraken in terms of when we need to get the latest version of development onto the branches we worked on and avoid merge conflicts more. Also possibly avoid having too much collision in between each other's tasks relying on each other. Lastly, I believe we should collectively talk more to each other about what we expect of features before implementation to avoid having changes being made late into working in the sprint.”

---
<a name="sprint-3"></a>

**Sprint 3**  
**Contributions**

**Samvabi:** “In addition to finishing up shelf life, my main focus this sprint was deployment, which served to be a real challenge\! The process had a lot of hurdles and I was redirected a lot. Using Google Cloud Run as the deployment platform, I made changes to the underlying mechanisms that we have been using since the beginning of development, making them suitable for production. This included:

* changes to the Dockerfiles, package.json, webpack.config.js   
* creating Makefiles with commands to build and deploy  
* changing hard-coded URLs 

Throughout this process, I continually debugged and tested the deployed application and issues such as session management and cookies came up. Since I was working independently on deployment, a lot of my commits can be found in this [link](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/deployment?dest=development) without the appropriate naming convention. This was because I continued debugging and working on deployment after Sprint 3 ended, before the demo. In addition, some work was done outside of the codebase on Google Cloud Run and I have provided screenshots in the Jira.”

* SCRUM-111 Shelf Life | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/SCRUM-111-shelf-life-continued)  
* SCRUM-122 Configure Environment Variables for Deployment, Set Up Deployment Platform | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-122-deployment)  
* SCRUM-113 Production Changes | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-113-production-changes)  
* SCRUM-130 Deploy to Google Run Cloud | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-130-deploy-to-google-run-cloud)  
* SCRUM-135 Documentation | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/SCRUM-135-deploymentdocumentation) 


**Rebecca**: “During the final sprint, my primary focus was enhancing and improving the recipes page. I resolved database connection issues, enabling users to successfully save recipes they want to keep. Additionally, I implemented a missing ingredients form, which allows users to seamlessly add ingredients from a recipe they’d like to "cook now" that are not already in their inventory. The form is pre-populated with these missing ingredients for user convenience, allowing them to specify the desired quantity and easily submit the items to their grocery list. Alongside these tasks I aided in the creation of the recipebot as well as the reformatting of the overall recipe UI. Various commits to enhance these features are made and are seen on development.” 

* SCRUM-144 Recipe UI Improvement | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-144-recipe-ui-improvement)  
* SCRUM-136 Creation Missing Ingredient Form | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-136-creation-of-missing-ingredient)  
* SCRUM-119 Creation of RecipeBot | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-119-create-recipe-chatbot)  
* SCRUM-120 Fixing Recipe Database Connection | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-120-fixing-recipe-database-connect)

**Suvesha: “**In this sprint, I improved the recipe page and user experience. I added a feature to save and favorite recipes from the Recipe Bot and generate recipes from the preferences that the user enters. I also made the recipe search and compared ingredients with inventory items and generated the missing items for the selected recipe. I also fixed bugs, like the UI not updating right away, the calorie feature not working, and the recipe table misaligned. These changes made the app easier to use and look better.**”**

* SCRUM-137 Recipe ingredients vs. Inventory items comparison| [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/SCRUM-137-recipe-ingredients-vs.-invento) [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-137?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC)  
* SCRUM-138 Fixing bugs in recipe page| [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/SCRUM-138-fixing-bugs-in-recipe-page) [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-138?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC)  
* SCRUM-140 Display recipe options in chat and allow user to mark it as saved or favourite| [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-140-display-recipe-options-in-chat) [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-140?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC)  
* SCRUM-141 User Option selection integration and recipe search| [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-141-user-option-selection-integrat) [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/issues/SCRUM-141?jql=project%20%3D%20%22SCRUM%22%20ORDER%20BY%20created%20DESC) 

**Chloe:** “In this final sprint, I focused on using openAI’s API to automate some of the data entry for grocery items. When items are added, openAI automatically categorizes them and determines their (likely) location, which enhances usability of the application and helps with adding missing ingredients from a recipe to grocery list. Additionally, I reformatted the grocery page UI to be more consistent with other areas of the application and more usable.”

* feature/SCRUM-110-alter-listener-to-get-item-nam [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-110) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-110-alter-listener-to-get-item-nam)  
* feature/SCRUM-112-send-name-of-item-to-openai-ap [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-112) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/feature/SCRUM-112-send-name-of-item-to-openai-ap)  
* SCRUM-114-receive-response-and-set-items [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-114) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-114-receive-response-and-set-items)  
* SCRUM-134-grocery-form-ui-fix [Jira](https://cs3398-cardassians-fall24.atlassian.net/jira/software/projects/SCRUM/boards/1/timeline?selectedIssue=SCRUM-134) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-134-grocery-form-ui-fix)  
* SCRUM-142-automatic-location [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-142) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/%7B1c6f132c-5209-4bf7-80bd-8438260344bc%7D/branch/SCRUM-142-automatic-location)


**Yasbeth:** “For this sprint, my focus was primarily on fixing previously buggy features and finishing adding features passed over to this sprint due to lack of timing. I was able to fix a bug that would only have items show up in the grocery list after being inputted into the grocery form after a user refreshes the page. Items would appear as ‘low’ stock status after the first item was input into inventory and that feature was changed to be automatically put to ‘high’ stock status. Now items can be transferred from the grocery list to inventory and a ‘submit’ button was added to carry out this feature. The inventory errors were made to be more specific in what the users are missing when attempting to input items and these error changes were also added to the grocery list and aside from the error specification when a user tries to add an existing item to their inventory it increments now. Lastly, a preview link to chatbot feature was implemented and the preview hover link was added to the chat bot and displays API images that were fetched from the API. The same API image feature was added to the table that appears when a user presses the ‘Generate Recipes’ button but instead of it being a hover feature like it was for the chatbot, an images column was added to the table that displays the API images of the recipes that were generated.”

* feature/SCRUM-131-fix-refresh-page-bug-in-grocer [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-131) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-131-fix-refresh-page-bug-in-grocer)  
* feature/SCRUM-132-automatically-make-items-input [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-132) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-132-automatically-make-items-input)  
* feature/SCRUM-133-grocery-list-to-inventory [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-133) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-133-grocery-list-to-inventory)  
* feature/SCRUM-129-preview-link-to-chatbot [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-129) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-129-preview-link-to-chatbot)  
* feature/SCRUM-143-inventory-errors-specification [Jira](https://cs3398-cardassians-fall24.atlassian.net/browse/SCRUM-143) | [Bitbucket](https://bitbucket.org/cs3398-cardassians-f24/groceru/branch/feature/SCRUM-143-inventory-errors-specification)

**Report![][image1]**  

![Sprint 3 Burnup](images/sprint3burnup.jpg)

**Retrospective**

**What Went Well?**

Team Consensus: 

* The team worked effectively together, splitting tasks sensibly and supporting each other through challenges. Everyone was a great team player, pulling their weight, and ensuring that all voices were heard. Improved communication during this sprint helped resolve coding issues and made collaboration smoother.  
* Team members expanded their technical knowledge and honed their problem-solving skills. Working on a large project allowed everyone to explore new areas, tackle unfamiliar topics, and learn how to navigate working collaboratively on code in a larger group.  
* Each member focused on their specific tasks or pages, which allowed for individual strengths to shine. Seeing their contributions come to life, like the recipes page or deployment successes, was rewarding and fostered a sense of pride in the application.  
* Despite challenges such as deployment issues, feature overlaps, and bug fixes, the team remained open to helping each other and ensuring that all problems were resolved. This sprint demonstrated the group’s ability to adapt and persevere, which resulted in a polished and functional final product.

Individual thoughts:

* **Samvabi**: “This project was an amazing experience and I’m so glad I got the chance to work with my team\! This sprint specifically was really challenging for me because deployment was giving me a hard time, but when everything clicked, it was rewarding and made me feel proud of myself and all the work my team and I have done.”  
* **Suvesha:** “This sprint was both challenging and rewarding for the team. The code was often difficult and required a lot of time for debugging and fixing issues, but we stayed persistent and overcame the challenges. Teamwork was key—everyone supported each other, worked hard, and made sure all voices were heard. Fixing bugs and dealing with overlapping features took effort, but we stayed focused and worked through it together. We also learned new skills and grew as developers. In the end, it was exciting to see everything come together, and we are proud of the application we built as a team.”  
* **Rebecca:** “To finish this semester off I believe we performed well and created a nice application. It was super nice to work with a team of women who are passionate about their work and were always willing to be a helping hand\! It was quite challenging at times, but overall tested my skills with topics I had never studied before. This sprint specifically was enjoyable since I focused heavily on one page of the application (recipes) and saw it come to life.”   
* **Chloe:** “I think we worked very well as a team overall. We split up the work sensibly, and we always supported each other when we were having problems. We were all great team players- everyone pulled their weight, and everyone’s voice was heard. I also think we did a good job of sticking to our niches and working with our individual strengths. I am very proud of my team’s efforts and I genuinely enjoyed working alongside them.”  
* **Yasbeth:** “I feel that during this sprint we were able to better communicate with each other when a problem occurred, how to resolve problems within the code, and overall got better at responding to each other. One thing that I would say did not go well was that we would erase bits of each other's features or collide with existing features when adding new ones and have to go back and fix it but we were able to fix everything properly in the end regardless. It was nice to have this learning experience of being able to work in such a large group and be able to create Groceru. I was able to expand my knowledge on coding further, I learned how to better communicate in a group, and I was able to navigate how to better work on code with others and the technologies we were utilizing for this project. We were really open to helping each other in fixing bugs/cleaning up code for this sprint and it was really nice to be able to have that reassurance from teammates that they were willing to help out if one was unable to resolve what they were working on. Working with this group has been a wonderful experience and I hope all continues to go well for everyone going forward.”

**What Might Be Impeding Us from Performing Better?**

Team Consensus: 

* Debugging and fixing overlapping features took a significant amount of time, slowing down overall progress and causing delays in some tasks.  
* At times, coordinating efforts and ensuring all changes were properly aligned with existing features was difficult, leading to extra work in resolving conflicts and re-implementing certain functionalities.

Individual thoughts: 

* **Samvabi**: “Time to dedicate solely to this project impeded my performance. It took hours upon hours of banging my head on the computer to get deployment to work and everytime I looked away, it felt like it took a lot of time to get me back to where I was when I left off.”  
* **Suvesha**: “One of the main challenges I faced was dealing with merge conflicts and re-merging changes, particularly when working on the same file as Rebecca. Sometimes, we ended up working on similar functionalities, which caused overlapping changes and required extra effort to resolve. This distribution of tasks, while well-intended, led to confusion and slowed down progress. The lack of clear task separation in some areas prevented us from performing better because it resulted in delays and extra work fixing conflicts. Improved task distribution and clearer coordination could have helped us avoid these issues and worked more efficiently.”  
* **Rebecca:** “I too, agree with Chloe. At times it was difficult to manage the difficult personal or general blocks since the heavy coursework within this course and others alike. Overall, we always managed to communicate effectively to alleviate each other of any blocks that seemed to impede on our progress.”  
* **Chloe:** “The only obstacles that we encountered arose from our divided focus- we are students, and we each had a lot of other things going on, so we didn’t always have the ability to all work together or complete as much as we would like to resolve blocks efficiently. I think, had we all been on a team in a professional environment working solely on this project, we could have delivered something truly great and production-ready.”  
* **Yasbeth:** “I felt that balancing the work of other classes and for the project was tedious. It was hard to be able to make changes to the code more increasingly when other deadlines were going on as we neared finals. Sometimes I wanted to fix bugs/implement finishing touches for a task but was delayed a bit in doing so because I had deadlines approaching very soon (such as having assignments due the same day I was working on my tasks at 6 PM.) Regardless I felt that we did as well as we possibly could in balancing the work in the end and were able to help clean up any problems that occurred to help each other. If we were in a work environment instead of a college-based one I confidently believe the program could have come out more polished significantly.”

**What Can I Do to Improve?**

* **Samvabi**: “I could have seeked help on deployment sooner. For future projects, I plan on not only communicating with my team that I was struggling but also asking for assistance. This will be shown by my reaching out to team members who are more knowledgeable on certain technologies or have time to help me.”  
* **Suvesha**: “To improve, we can focus on better task distribution by assigning clear and specific responsibilities to avoid overlap. Regular check-ins and updates will help keep everyone aligned and prevent working on the same feature. Using version control more effectively, with smaller, frequent commits and early pull request reviews, will help catch conflicts sooner. For tasks that need collaboration, pair programming can be a good solution to ensure both team members are on the same page and reduce conflicting changes.”  
* **Rebecca:** “Personally, I believe I could have overall developed a better understanding of the importance of docker and its role in streamlining development and deployment for our project. Additionally, since many of the technologies we used were new to me, I could have specifically focused more on bridging the gap between the API calls and the JavaScript files that interact with our pages.”  
* **Chloe:** “I think I could have taken more time to read documentation and practice the syntax of flask and react in the beginning. My lack of knowledge of syntax caused quite a few bugs and slowed me down often. Also, I could have taken more time to plan the architecture of the project and make sure everyone understood the docker situation, because that ended up impeding the deployment process.”  
* **Yasbeth:** “I felt that I could’ve gotten a better understanding of Docker and WSL because both kept crashing/breaking on my end multiple times when trying to complete tasks. Due to my rushing to get work done, I had to simply uninstall and reinstall for a faster solution when encountering problems with them. I feel that if I had gotten a better understanding of it from the beginning I would’ve had a better idea of what was causing problems when these errors suddenly occurred with those technologies. It would often delay me from pushing commits and completing tasks sooner and had I looked into it sooner I could have saved more time instead of spending all the time I spent trying to fix these problems.”


**AI**  
How it helped: 

* The use of AI helped our team’s efficiency tremendously. We used it in pretty much every aspect of the project, from deciding what tech stack to use to writing code to debugging. We were all using tools that we were not familiar with, so chatGPT was a consistent help with explaining how technologies work, identifying bugs, and giving tips on structuring the codebase. 


What it was good at:

* Identifying bugs. There were many times that we would give chatGPT a function and a stack trace and ask it to give suggestions for what may be causing errors. This helped a lot with small syntax and logic errors.   
* AI provided clear and efficient suggestions for refactoring existing code, making it more readable and maintainable.  
* It was excellent at generating quick code snippets or examples when we needed to implement new features or explore unfamiliar libraries, speeding up our development process.

What it was bad at:

* Solving complex docker problems  
* Sometimes suggestions chat would give on our code would collide with another teammate's code so we had to watch out for that.  
* AI sometimes gave incorrect explanations for less common errors or issues, leading to wasted time before we realized its suggestions were not helpful.