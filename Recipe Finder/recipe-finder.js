const searchInp = document.querySelector('.search-input');
const errorText = document.querySelector('.error-text');
const searchResultsText = document.querySelector('.search-results-text');
const recipeListContainer = document.querySelector('.recipe-list-container');
const mealDetails = document.querySelector('.meal-details');
const form = document.querySelector('.form');
const mealDetailsContainer = document.querySelector('.meal-details-container');
const backBtn = document.querySelector('.back-btn');
const emptyList = document.querySelector('.empty-list');


const nameURL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
const lookUpURL = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let query = searchInp.value.trim();

    getRecipeData(query);
    searchInp.value = '';
})

async function getRecipeData(input){
    const data = await fetch(nameURL + input);
    const response = await data.json();

    searchResultsText.textContent = `Search results for "${input}"`

    emptyList.classList.add('.hidden');

    if(response.meals){
        errorText.classList.add('hidden');
        renderRecipeList(response); 
        if(input !== ''){
            searchResultsText.classList.remove('hidden')
        }else{
            searchResultsText.classList.add('hidden')
        };
    }else{
        errorText.classList.remove('hidden');
        errorText.textContent = `No recipe found for "${input}". Try another search term`;
        searchResultsText.classList.add('hidden');

    }
    
}

function renderRecipeList(data){
    recipeListContainer.innerHTML = '';

    data.meals.forEach(element => {
        const div = document.createElement('div');
        div.dataset.mealId = element.idMeal;
        div.classList.add('meal-container')
        
    div.innerHTML = `
             <img src="${element.strMealThumb}" alt="meal image" class="meal-img">
            <h3 class="meal-header">${element.strMeal}</h3>
            <span class="meal-category">${element.strCategory}</span>
        `;
        
        recipeListContainer.appendChild(div);

    div.addEventListener('click', recipeDetails);
    });

    
}

async function recipeDetails(e){

    try{
        let mealId = e.target.closest('.meal-container').dataset.mealId;
        let mealResult = await fetch(lookUpURL + mealId);
        let results = await mealResult.json();
        mealDetailsContainer.innerHTML = '';

        function ingredients(results){
            let ingredientsHTML = '';
                
            for(let i = 1; i<=20; i++){
                if(results.meals[0][`strIngredient${i}`].trim() !== ''){
                    ingredientsHTML += `
                    <li><i class="fa-solid fa-circle-check"></i>${results.meals[0][`strIngredient${i}`]} ${results.meals[0][`strIngredient${i}`]}<li>`
                }
            }
                
                return ingredientsHTML;
                
        }
        
        let div = document.createElement('div');
        div.classList.add('meal-details');
        div.innerHTML = `
            <button class="back-btn" onclick='backToResults()'><i class="fa-solid fa-arrow-left-long"></i> Back to recipes</button>
            <img src="${results.meals[0].strMealThumb}" alt="meal image">
            <h2 class="meal-detail-title">${results.meals[0].strMeal}</h2>
            <div class="meal-category">${results.meals[0].strCategory}</div>
            <h4><i class="fa-brands fa-readme"></i> Instructions</h4>
            <p class="meal-instructions">${results.meals[0].strInstructions}</p>
            <h4 class="Ingredients-heading">Ingredients</h4>
            <ul class="Ingredients-list">
                ${ingredients(results)}
            </ul>
            <button class="video-link"><a href="${results.meals[0].strYoutube}" target="_blank"><i class="fa-brands fa-youtube"></i> Watch Video</a></button>
        `

        mealDetailsContainer.appendChild(div);
        mealDetails.classList.remove('hidden');
        mealDetailsContainer.scrollIntoView({behavior: 'smooth'});

    }catch{
         console.log('error')
    }


    
};


function backToResults() {
            mealDetails.classList.add('hidden');
};

window.addEventListener('DOMContentLoaded', ()=>{
    getRecipeData(searchInp.value.trim());
    searchInp.value = '';
})

