
## 1. Architecture overview

StudentBridge follows a client-server architecture based on
the MERN stack (MongoDB, Express.js, React and Node.js).
The project is developed using modern web development technologies. The technology choices are based on my academic experience, the requirements of the application and the goal of developing a fullstack web application.

Communication between the frontend and backend is handled
through a REST API using HTTP requests and JSON responses.

## 2. System architecture diagram

![System Architecture](./images/System-Architecture.png)


## 3. Technologies

### 3.1 Frontend technologies
The frontend is responsible for displaying the user
interface and handling user interactions.

- React: Use to build the user interface with components.
- ite: Use as the frontend development and build tool.
- Material UI(MUI): Use to create a consistent, responsive and user friendly interface.
- Theme: application styling and theme configuration.
- Zustand: Use for managing application states.
- Axios: Use to communicate with the backend through HTTP requests.
- Cloudinary: Use for uploading and storing user profile images and other media.
- Jest: Use for testing React components

### 3.2 Backend technologies
The backend is responsible for processing client requests,
handling application logic, authenticating users and
communicating with the database.

- Node.js: Use as the JavaScript runtime environment for the backend.
- Express.js: Use to build the REST API and handle HTTP request.
- MongoDB: Use as the database to store user information,
- Json Web Token(JWT): Use for user authentication and protecting.
- Supertest: Use to help testing the API.

### 3.3 Database technologies

- MongoDB: Document-oriented NoSQL database.MongoDB is used to store application data.
- Mongoose: Schema definition and data validation
- ObjectId: Document identification and references

### 3.4 Development tools

- Visual Studio Code: Used as the main code editor.
- Git: Used for tracking code changes and managing development history.
- GitHub: Used for storing the source code and managing the project repository.
- Trello: Used for organizing development tasks and tracking project progress.
- CI/DI(GitHub Actions): Use for deploying


## 4. Technology selection

React was selected because its component-based architecture
supports reusable and maintainable user interfaces.

Material UI provides consistent UI components and supports
responsive application design.

Zustand was selected as a lightweight state management
library with a simple API.

Node.js and Express.js allow the frontend and backend
to be developed using JavaScript.

MongoDB provides a flexible document-oriented database
structure suitable for user profiles, posts and comments.

Mongoose simplifies database operations, schema definition
and document relationships.



## 5. Communication between frontend and backend

The frontend communicates with the backend through
HTTP requests using Axios.

The general communication process is:

1. The user interacts with the React user interface.
2. The frontend service sends an HTTP request.
3. Express receives and processes the request.
4. The controller handles the application logic.
5. Mongoose communicates with MongoDB when required.
6. The backend returns a JSON response.
7. The frontend updates the application state and UI.

## 6. Authentication and security

The application uses JWT-based authentication and
bcrypt password hashing.

The authentication process is:

1. The user enters login credentials.
2. The frontend sends the credentials to the backend.
3. The backend retrieves the user from MongoDB.
4. The password is verified using bcrypt.
5. A JWT is generated if the credentials are valid.
6. The token and user information are returned.
7. The frontend manages authentication state using Zustand.
8. The token is included in protected API requests.
9. Google authentication 


## 7. Further architectural development

Future development may include:

- Automated frontend and backend testing.
- CI/CD pipeline using GitHub Actions.
- Docker containerization.
- Real-time communication.
- Mobile application development.

## 8. Current architecture status

The basic frontend, User authentication and basic backend functionality
have been developed.

