// ----- HotUKDeals RSS fetch using free CORS proxy -----
async function fetchDeals() {
  const CORS_PROXY = "https://api.allorigins.win/get?url="; // free proxy to bypass CORS
  const RSS_URL = encodeURIComponent("https://www.hotukdeals.com/rss");
  
  try {
    const res = await fetch(CORS_PROXY + RSS_URL);
    const data = await res.json();
    
    // Parse XML
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(data.contents, "text/xml");
    
    const items = xmlDoc.querySelectorAll("item");
    const list = document.getElementById("deals");
    list.innerHTML = ""; // clear old items

    // Show first 10 deals
    items.forEach((item, index) => {
      if(index >= 10) return;
      const title = item.querySelector("title").textContent;
      const link = item.querySelector("link").textContent;
      const li = document.createElement("li");
      li.innerHTML = `<a href="${link}" target="_blank">${title}</a>`;
      list.appendChild(li);
    });

  } catch (err) {
    console.log("Error fetching deals:", err);
    document.getElementById("deals").innerHTML = "Unable to load deals. Try again later.";
  }
}

// Call fetchDeals on page load
fetchDeals();

// Refresh deals every 5 minutes
setInterval(fetchDeals, 5 * 60 * 1000);


// ----- Price Tracker -----
let items = JSON.parse(localStorage.getItem("tracker")) || [];

function addItem() {
  const item = document.getElementById("item").value;
  const price = document.getElementById("price").value;
  if(!item || !price) return alert("Enter both name and target price");
  
  items.push({ item, price });
  localStorage.setItem("tracker", JSON.stringify(items));
  render();
  document.getElementById("item").value = "";
  document.getElementById("price").value = "";
}

function render() {
  const list = document.getElementById("tracker");
  list.innerHTML = "";
  items.forEach((i, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${i.item} – £${i.price} <button onclick="removeItem(${index})">❌</button>`;
    list.appendChild(li);
  });
}

function removeItem(index) {
  items.splice(index, 1);
  localStorage.setItem("tracker", JSON.stringify(items));
  render();
}

render();