const output = document.getElementById("output");
const btn = document.getElementById("fetchBtn");

// Utility: Create & append a table from data
function displayTable(title, data, keys) {
  const section = document.createElement("div");
  const heading = document.createElement("h2");
  heading.textContent = title;
  section.appendChild(heading);

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  // Header
  const headerRow = document.createElement("tr");
  keys.forEach(key => {
    const th = document.createElement("th");
    th.textContent = key;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);

  // Rows (limit to 5 items for clarity)
  data.slice(0, 5).forEach(item => {
    const tr = document.createElement("tr");
    keys.forEach(key => {
      const td = document.createElement("td");
      td.textContent = item[key];
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  section.appendChild(table);
  output.appendChild(section);
}

// PromiseAPI1 → fetch posts
function PromiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayTable("Posts", data.posts, ["id", "title"]);
          resolve(true); // resolved after displaying data
        })
        .catch(err => reject("Error fetching posts: " + err));
    }, 1000);
  });
}

// PromiseAPI2 → fetch products
function PromiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
          displayTable("Products", data.products, ["id", "title", "price"]);
          resolve(true);
        })
        .catch(err => reject("Error fetching products: " + err));
    }, 2000);
  });
}

// PromiseAPI3 → fetch todos
function PromiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then(res => res.json())
        .then(data => {
          displayTable("Todos", data.todos, ["id", "todo", "completed"]);
          resolve(true);
        })
        .catch(err => reject("Error fetching todos: " + err));
    }, 3000);
  });
}

// Button click → start promise chain
btn.addEventListener("click", () => {
  output.innerHTML = `<p class="loading">Loading data...</p>`;

  PromiseAPI1()
    .then(res1 => {
      if (res1) return PromiseAPI2();
    })
    .then(res2 => {
      if (res2) return PromiseAPI3();
    })
    .catch(err => {
      output.innerHTML = `<p style="color:red;">${err}</p>`;
    });
});
