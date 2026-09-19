### Kenya News Hub

A React-based web application that aggregates, filters, and displays real-time news exclusively from **major Kenyan news sites**. This project streamlines local media consumption by pulling data from multiple publishers and presenting it in a clean, unified dashboard tailored specifically for a Kenyan audience. 

### Features

* **Kenya-Only Content:** Curated filtering logic that ensures only news relevant to Kenya is displayed.
* **Multi-Source Aggregation:** Designed to fetch updates from major local publishers (e.g., The Standard, Daily Nation, Citizen News, Star Kenya).
* **Real-Time Display:** Fetches the latest headlines dynamically to keep users informed on local breaking news.
* **Responsive UI:** Built using standard modern web practices to look great on both mobile and desktop screens.

### Project Structure

The project was bootstrapped using **Create React App** and follows a standard React configuration: 

* /src: Contains the source code including components, news fetching scripts, and styling.
* /public: Static assets and the main HTML entry point.
* package.json: Manages the project dependencies and configuration scripts.

### Getting Started

Follow these instructions to get a copy of the project up and running on your local machine. 

### Prerequisites

Make sure you have **Node.js** and **npm** installed on your system. 

### Installation

1. Clone the repository: 

bash

git clone https://github.com/gladyssoumaa/news-hub.git

Use code with caution.
2. Navigate into the project directory: 

bash

cd news-hub

Use code with caution.
3. Install the required dependencies: 

bash

npm install

Use code with caution.

### Available Scripts

In the project directory, you can run the following commands: 

### npm start

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser. The page will reload automatically if you make edits. 

### npm run build

Builds the app for production to the build folder.
It correctly bundles React in production mode and optimizes the build for peak performance, preparing it for clean deployment. 

### How it Works (Under the Hood)

While specific architectural details depend on your exact implementation logic in /src, applications of this type typically operate in one of two ways: 

1. **API Integration:** Pulling from news aggregator APIs or developer portals of specific Kenyan news agencies using custom query parameters (e.g., country=ke).
2. **RSS Feed / Scraping Parsing:** Pulling public RSS feeds directly from major Kenyan domains and mapping the XML/JSON data directly into React state components.
