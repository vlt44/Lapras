# lapras
Lapras: Both a majestic water pokemon and the product list manager of our
🌈 dreams ✨

The purpose of this assignment is to mimic, as much as possible, a typical vertical
ticket on team Aires. Your ticket is FE-0001: As a user I can manage a list of products within
the Lapras UI.

The initial UI has already been completed; development instructions and acceptance criteria 
for the project are below. In order for this ticket to proceed to the next stage of the 
software development cycle on the road to production, all acceptance criteria must be met. 
At least one meaningful unit test must also be submitted. 

**The provided stack is just starting point, feel free to refactor or change code like a typical pull request.
If any big changes or additions are made, please document your thought process in the comments.**

## FE-0001
As a user I can manage a list of products within the Lapras UI

Background:
Our users need a new product manager to be able to quickly update and view product
details. This UI will be used in an internal tool accessed by users primarily 
on a Chrome desktop browser. They would like to be able to efficiently view & add products.

### Technical Notes
- The stack used for this product is [Next JS](https://nextjs.org/) (typescript), [sqlite](https://www.npmjs.com/package/sqlite) and Next JS API for the backend.
- [Material UI](https://mui.com/) is the UI component/styling library of choice for Lapras.
- The endpoints you need to retrieve and insert products are already implemented in /api, you don't need to change any of that code (unless you want to refactor or improve something).

### Acceptance Criteria
- As a user I can see a list of products, in a Table. For 
each product, I can see the id, name, and description
- As a user I can add a new product

### Nice To Have / Bonus Points 
- Filter product table by search
- After inserting a product, refresh the table to show the new product in the list

### Wireframe
![wireframe01](./wireframe01.png "wireframe01")

------------

![wireframe02](./wireframe02.png "wireframe02")

#### Endpoints provided
##### Return list of products

Request:
`GET /api/products`

Response: (status 200)
```json
[
    {"id":101,"name":"Some name","description":"Other description"},
    {"id":102,"name":"Another name","description":"More descriptions"}
]
```

##### Insert a new product

Request:
`POST /api/products`
Body: 
```json
{"name":"Some name","description":"Other description"}
```
Response: (status 201)
Empty


### Code Review Categories
Like a typical code review on our team, your code will be evaluated for the following categories: 

- Linting & Code Organization
- Component Architecture
- Performance & Optimization
- Third Party Library Selection
- Scalability & Readability
- Enjoyable, Modern, and Nice User Experience & interface

### Requirements
- Node >= v16.14.2
- Yarn >=1.22.19
- git >= 2.32.1

### Start project
In order to start this app locally you have to run:
- `yarn install`: this will install the components needed to run the app
- `yarn dev`: will start the app in localhost:3000 as well as the sqlite database

### How To Submit
- Work on it as a normal repo, add your commits in main branch. **Don't push your change into any remote service**
- Once you are done create a git bundle with: `git bundle create FirstnameLastname.git HEAD` and send the generated .git file to us
