# MVC Pattern

The Cab Booking application follows the **Model-View-Controller (MVC)** architectural
pattern, a software design approach that separates an application into three
interconnected layers. This separation allows for modularity, easier maintenance, and
scalability.

## Model Layer (Data Layer)
Responsible for handling all data-related logic — schema definitions and database
operations, implemented using **Mongoose** (`server/models/`).

## Controller Layer
Acts as an intermediary between the view (routes) and the model. Receives incoming
requests, processes input (validation/transformation), calls the appropriate model
methods, and returns a response (`server/controllers/`).

## View Layer (Routing Layer)
In a backend REST API, the "View" is the routing layer, where endpoints are defined.
These determine how the backend responds to GET/POST/PUT/DELETE requests and invoke
the right controller functions (`server/routes/`).

## Advantages of Using MVC in This Project
- **Separation of Concerns:** Each layer has a clearly defined responsibility.
- **Scalability:** New features are added via new routes/controllers/models.
- **Reusability:** Logic in controllers and models can be reused.
- **Testing:** Each layer can be tested independently.
- **Collaboration-Friendly:** Multiple developers can work on different layers without conflict.
