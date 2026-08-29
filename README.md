# odin-hashmap

A HashMap implementation featuring hashing, collision handling, and dynamic
bucket resizing. This project uses a hash function which efficiently distribute
the data through the HashMap buckets making lookup as fast as possible.
Furthermore, collisions are handled by making use of linked lists in each bucket
since collisions can never be feasibly prevented so keys with the same bucket
are just chained together in the same bucket so each unique data can be
accessed. And this implementation also features dynamic storage resizing where
the buckets would double in size whenever the load factor exeeds the default
amount which makes the HashMap scale with the size of data and keep data
distribution and lookup efficient.

## Built With

- JavaScript
- Node.js
- Jest (Testing)

## Features

- Feature 1
- Feature 2
- Feature 3

## Installation

### Prerequisites

Ensure you have the following installed on your system:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (npm is included)

---

### Getting Started

1. Clone the repository:

```bash
git clone https://github.com/tristanacosta1/odin-hashmap.git
```

2. Enter the repository:

```bash
cd odin-hashmap
```

3. Install project dependencies:

```bash
npm install
```

## Usage & Scripts

Run the main script in your terminal:

```bash
npm run exec
```

Run the Jest test suite:

```bash
npm test
```

Run code formatting and linting:

```bash
npm run format
npm run lint
```
