
## 1. Database overview

StudentBridge uses MongoDB, a NoSQL document-oriented database,
to store user information, posts and comments.

Mongoose is used as an Object Data Modeling (ODM) library
to define schemas, validate data and manage relationships
between documents.

The database currently consists of three collections:

- Users
- Posts
- Comments

## 2. Database technologies

| Technology | Purpose |
|---|---|
| MongoDB | Database and data storage |
| Mongoose | Schema definition and data modeling |
| ObjectId | Document identification and references |
| bcrypt | Password hashing |

## 3. Database schemas

### 3.1 User

The User collection stores account information,
profile information.

Source: `server/models/user.js`

| Field | Data type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Automatic | Unique user identifier |
| username | String | Yes | Unique username, minimum 4 characters |
| name | String | No | User's full name |
| email | String | Yes | Unique email address |
| passwordHash | String | No* | Hashed password |
| followersCount | Number | No | Number of followers, default 0 |
| followingCount | Number | No | Number of followed users, default 0 |
| lastSeen | Date | No | Last activity, default null |
| profilePicture | String | No | Profile picture URL with a default image |
| posts | ObjectId[] | No | References to the user's posts |

#### Validation rules

- Username must be unique.
- Username must contain at least four characters.
- Username can contain letters, numbers and underscores.
- Email must be unique and is required.
- Passwords are stored as hashes rather than plain text.
- Password hashes are excluded from JSON responses.

### 3.2 Post

The Post collection stores content published by users,
including text, media and tags.

Source: `server/models/post.js`

| Field | Data type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Automatic | Unique post identifier |
| title | String | No | Post title |
| content | String | No | Post content |
| creator | ObjectId | No | Reference to the User model |
| tags | String[] | No | Tags associated with the post |
| mediaUrl | String | No | Image or video URL |
| mediaType | String | No | Image or video |
| likeCount | Number | No | Number of likes, default 0 |
| createdAt | Date | No | Post creation date |

#### Validation rules

- Media type must be either image or video, if provided.
- The default number of likes is zero.
- The creator field references the User model.

### 3.3 Comment

The Comment collection stores comments associated
with users and posts.

Source: `server/models/comment.js`

| Field | Data type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Automatic | Unique comment identifier |
| user | ObjectId | Yes | Reference to the User model |
| post | ObjectId | Yes | Reference to the Post model |
| text | String | Yes | Comment content |
| createdAt | Date | No | Creation date, default Date.now |

#### Validation rules

- Each comment must reference a user.
- Each comment must reference a post.
- Comment text is required.

## 4. Database relationships

MongoDB documents are connected using ObjectId references.

| Relationship | Cardinality | Description |
|---|---|---|
| User - Post | One-to-many | A user can create multiple posts. |
| User - Comment | One-to-many | A user can write multiple comments. |
| Post - Comment | One-to-many | A post can have multiple comments. |

The Post model contains a reference to its creator.

The User model contains an array of references to posts.

The Comment model contains references to both
the user and the associated post.

These relationships are managed through Mongoose references.
MongoDB does not automatically enforce foreign key constraints.

## 5. Entity Relationship Diagram (ERD)

Database structure and relationships:


    USER {
        ObjectId _id PK
        String username UK
        String name
        String email UK
        String passwordHash
        Number followersCount
        Number followingCount
        Date lastSeen
        String profilePicture
        ObjectId[] posts FK
    }

    POST {
        ObjectId _id PK
        String title
        String content
        ObjectId creator FK
        String[] tags
        String mediaUrl
        String mediaType
        Number likeCount
        Date createdAt
    }

    COMMENT {
        ObjectId _id PK
        ObjectId user FK
        ObjectId post FK
        String text
        Date createdAt
    }
```

PK = Primary identifier

FK = Logical reference to another document

UK = Unique key

![ERD Diagram](./images/ERD-Diagram.png)


## 6. Data security

- Password hashing using bcrypt.
- JWT-based authentication.
- Unique usernames and email addresses.
- Exclusion of password hashes from user JSON responses.
- Database configuration through environment variables.


## 7. Current database implementation status

| Model | Status |
|---|---|
| User | Implemented |
| Post | Implemented |
| Comment | Schema implemented, API functionality pending |

The database models provide the foundation for
the StudentBridge application.

The complete functionality for comments, likes
and following users is still under development.

## 8. Future database development

The database may be extended to support:

- Study groups
- Student events
- Internship opportunities
- Private messages
- Notifications
- Individual likes and follower relationships

These features are planned extensions and are not
part of the current database implementation.


