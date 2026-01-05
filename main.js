document.addEventListener("DOMContentLoaded", function () {

  const content = document.getElementById("content");

  document.getElementById("homeBtn").onclick = showHome;
  document.getElementById("foodBtn").onclick = showFoods;
  document.getElementById("drinkBtn").onclick = showDrinks;
  document.getElementById("dessertBtn").onclick = showDesserts;

  function showHome() {
    content.innerHTML = `
      <div class="home">
        <h2>Welcome to the Best Restaurant 🍕🍹🍰</h2>
        <p>Choose Foods, Drinks, or Desserts below</p>
      </div>
    `;
  }

  function showFoods() {
    content.innerHTML = `
      <div class="grid">
        <div class="card">
          <img src="https://images.unsplash.com/photo-1601924578024-63214f0f3816?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Pizza</h3>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1562967916-eb82221dfb35?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Burger</h3>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1604908177522-58a6c0b3e172?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Pasta</h3>
        </div>
      </div>
    `;
  }

  function showDrinks() {
    content.innerHTML = `
      <div class="grid">
        <div class="card">
          <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Cola</h3>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1572448862524-7e0816fcd3a0?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Orange Juice</h3>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Coffee</h3>
        </div>
      </div>
    `;
  }

  function showDesserts() {
    content.innerHTML = `
      <div class="grid">
        <div class="card">
          <img src="https://images.unsplash.com/photo-1599785209793-0fc8a4c8f37b?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Cake</h3>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1603133872876-6e22c8e77e61?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Ice Cream</h3>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1600566751422-3e5c7f7d8c5d?auto=format&fit=crop&w=200&h=120&q=80">
          <h3>Donut</h3>
        </div>
      </div>
    `;
  }

  showHome();

});
