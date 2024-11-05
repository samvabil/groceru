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

**Contributions**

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