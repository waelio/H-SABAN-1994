1| # Meteor Migration of Nuxt Minimal Starter
2| 
3| This repository was originally a Nuxt.js application and has been migrated to Meteor.js while maintaining all functionalities.
4| 
5| ## Features
6| - Full compatibility with Vue components.
7| - Integrated MongoDB for database management.
8| - Supports real-time data synchronization using Meteor subscriptions.
9| - Enhanced routing and server-side functionalities tailored for Meteor.js.
10| 
11| ## Setup
12| 
13| Make sure to install dependencies:
14| 
15| ```bash
16| meteor npm install
17| ```
18| 
19| ## Development Server
20| 
21| Start the Meteor development server on `http://localhost:3000`:
22| 
23| ```bash
24| meteor
25| ```
26| 
27| ## Running Tests
28| 
29| Execute the following command to start the test runner:
30| 
31| ```bash
32| meteor npm test
33| ```
34| 
35| ## Production
36| 
37| Building and running the application for production:
38| 
39| ```bash
40| meteor build ./output-directory
41| ```
42| 
43| Follow the [official Meteor deployment guides](https://guide.meteor.com/deployment.html) for detailed steps on deploying to environments like Galaxy, Docker, or other cloud platforms.
44| 
45| ## Documentation
46| 
47| Check out the [Meteor documentation](https://docs.meteor.com/) for more information.
48| 
49| ## Notes on Migration from Nuxt.js
50| - The codebase has been refactored to utilize the Meteor.js conventions.
51| - Routes have been adapted from Vue Router to Meteor's routing system.
52| - Packages and dependencies aligned with Meteor's ecosystem.
53| 
54| ## Contributing
55| 
56| Contributions are welcome! Please fork this repository, make your changes, and create a pull request.
57| 
58| ## License
59| 
60| This repository is open-sourced under the MIT License.