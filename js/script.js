let elCountryList = document.querySelector(".country-list" ) // List
let elCountrySelect = document.querySelector(".country-select") // Select
let elSearshInput = document.querySelector(".country-search") // Search 
let elLikeBtn = document.querySelector(".like-btn") // Like button
let elSavedBtn = document.querySelector(".saved-btn")// Saved button
let elModalWrapper = document.querySelector(".model-wrapper")// Modal button
let elModalInner = document.querySelector(".modal-inner")// Modalinner button


let countries = get("countries") || countriesList

//********************************************************************************************************

// Storage save start
function set(key, value) {
    localStorage.setItem(key, typeof value == "object" ? JSON.stringify(value) : value)
}

function get(key) {
    try {
        const result = JSON.parse(localStorage.getItem(key))
        return result
    } 
    catch {
      return localStorage.getItem(key)  
    }
}
set("countries", countries)
// Storage save end

//********************************************************************************************************

// Modal start
function handleModalClick() {
    document.body.classList.toggle("dark")
}
// Modal end 

//********************************************************************************************************

// Modal code
function showModal(active) {
    if (active) {
        elModalWrapper.classList.remove("scale-[0]")
        elModalWrapper.classList.add("scale-[1]")
    }else{
        elModalWrapper.classList.add("scale-[0]")
        elModalWrapper.classList.remove("scale-[1]")
    }
}
elModalWrapper.addEventListener("click", (evt) => evt.target.id == "wrapper" && showModal())
// Modal code

//********************************************************************************************************

// format population
function formatPopulation(value) {
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, `,` );
}
// format population

//********************************************************************************************************

// Option part start
function renderSelectOptions(arr , list) {
    list.innerHTML = null
    let countryRes = arr.reduce((prevValue, item) => {
        if (!prevValue.includes(item.region)) { 
            prevValue.push(item.region)
        }
        return prevValue
    },["all"])
    countryRes.forEach(item => {
        let elOption = document.createElement("option")
        elOption.textContent = item
        elOption.value = item.toLowerCase()
        list.appendChild(elOption)
    });
}
renderSelectOptions(countries,elCountrySelect)
set("countries", countries)

elCountrySelect.addEventListener("change" , (evt) => {
     if (evt.target.value == "all") {
        renderCountries(countries , elCountryList)
    }else{
        const selecedList = countries.filter(item => item.region.toLowerCase() == evt.target.value)
        renderCountries(selecedList , elCountryList)
    }
})
// Option part end

//********************************************************************************************************

// List part start
function renderCountries(arr , list) {
    list.innerHTML = null;
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = " w-[300px] duration-300  hover:shadow-[0px_1px_10px_0px_#787878]  border-[#F0F0F0] bg-[#fff]  rounded-[20px]  owerflow-hidden  country-item"
        elItem.innerHTML= `
        <img class=" w-[300px] h-[200px] border-b-[#000]  rounded-t-[20px]" src="${item.img}" alt="Flag" width="300" height="200">
            <div class="px-5 pt-5  ">
                <p><span class="text-[#44B835] ">Country</span> : ${item.name}</p>
                <p><span class="text-[#44B835] ">Capital</span> : ${item.capital}</p>
                <p><span class="text-[#44B835] ">Ropulation</span> : ${item.population}</p>
                <p><span class="text-[#44B835] ">Region</span> : ${item.region}</p>
            </div>
            <div class="p-5 flex justify-between">
                <button onclick ="handleLikeBtnClick(${item.id})" class=" p-[8px] border-[1px] hover:bg-[#C7C5C5]  border-[#fff] rounded-[10px] bg-[#fff] "><img  src="${item.active ? '/images/Like-2.png' : '/images/Like-1.png' } " alt="Like" width="20px"></button>
                <button onclick = "handleSavedBtnClick(${item.id})" class="p-[8px] border-[1px]  border-[#fff] rounded-[10px] bg-[#fff] hover:bg-[#C7C5C5] "><img src="${item.saved ? '/images/Saved-2.png' : '/images/Saved.png' } " alt="Saved" width="20"></button>
                <button onclick="handleMoreBtnClick(${item.id})" class="  p-[8px] border-[1px]  border-[#fff] rounded-[10px] bg-[#fff] hover:bg-[#C7C5C5] "><img src="./images/More.png" alt="More" width="20"></button>
                <button onclick="handleUpdateCountry(${item.id})"  class="p-[8px] border-[1px]  border-[#fff] rounded-[10px] bg-[#fff] hover:bg-[#C7C5C5] "><img src="./images/Updeate.png" alt="Update" width="20"></button>
                <button onclick="handleDeleteBtnClick(${item.id})" class=" p-[8px] border-[1px]  border-[#fff] rounded-[10px] bg-[#fff] hover:bg-[#C7C5C5] "><img src="./images/delete.png" alt="delete" width="20"></button>
            </div>
        ` 
        list.appendChild(elItem)
    })
    elLikeBtn.children[0].textContent = countries.filter(item => item.active).length
    elSavedBtn.children[0].textContent = countries.filter(item => item.saved).length
}
renderCountries(countries,elCountryList)
set("countries", countries)

// List part end

//********************************************************************************************************

// LikeBtn part start
function handleLikeBtnClick(id){
    const findedObj = countries.find(item => item.id ==  id)
    findedObj.active = !findedObj.active    
    renderCountries(countries,elCountryList)
    set("countries", countries)


}
elLikeBtn.addEventListener("click" , () =>{
    const likeList = countries.filter(item => item.active)
    renderCountries(likeList, elCountryList) 
})


// LikeBtn part end

// Search part start
elSearshInput.addEventListener("input" , (evt) => {
    const searchedList = countries.filter(item => item.name.toLowerCase().includes(evt.target.value.toLowerCase()) || item.capital.toLowerCase().includes(evt.target.value.toLowerCase()))
    renderCountries(searchedList,elCountryList)
})
// Search part end

//********************************************************************************************************

// Saved part start
function handleSavedBtnClick(id) {
    const findedObj2 = countries.find(item => item.id == id)
    findedObj2.saved = !findedObj2.saved
    renderCountries(countries,elCountryList)
    set("countries", countries)


}
elSavedBtn.addEventListener("click" , () =>{
    const savedList = countries.filter(item => item.saved)
    renderCountries(savedList, elCountryList) 
})
// Saved part end

//********************************************************************************************************

// More part start

function handleMoreBtnClick(id) {
    const moreData = countries.find(item => item.id == id)
    showModal(true)
    elModalInner.innerHTML = `
        <div>
            <h2 class="font-bold text-center mb-[20px] border-b-[2px]">More information</h2>
            <div class= " flex justify-between  ">
                <img class="w-[300px] h-[200px]" src="${moreData.img}" alt="Flag" width="300" height="200">
                <div class= "px-3" >
                    <p><span class="text-[#44B835] ">Country</span> : ${moreData.name}</p>
                    <p><span class="text-[#44B835] ">Capital</span> : ${moreData.capital}</p>
                    <p><span class="text-[#44B835] ">Ropulation</span> : ${moreData.population}</p>
                    <p><span class="text-[#44B835] ">Region</span> : ${moreData.region}</p>
                </div>
            </div>
        </div>
    `       
}
// More part end

//********************************************************************************************************

// Delete part start
function handleDeleteBtnClick(id) {
    showModal(true)
    elModalInner.classList.remove("h-[300px]")
    elModalInner.classList.add("h-[150px]")
    elModalInner.innerHTML = `
        <div class="text-center">
            <h2 class= "font-bold text-[25px] mb-[20px] "> Are you sure to Delete!</h2>
            <div>
                <button onclick="handleCancelModal()" class="w-[45%] p-2 rounded-md bg-green-600 font-bold text-white">Cancel</button>
                <button onclick="handleSureDelete(${id})" class="w-[45%] p-2 rounded-md bg-red-600 font-bold text-white">Delete</button>
            </div>
        </div>
    `
    
}

function handleCancelModal() {
    showModal()
}

function handleSureDelete(id) {
    const deleteIndex = countries.findIndex(item => item.id == id)
    countries.splice(deleteIndex , 1)
    renderCountries(countries, elCountryList)
    set("countries", countries)
    showModal()
}
// Delete part end

//********************************************************************************************************

// Create  part start
function handleCreateCountry() {
    showModal(true)
    elModalInner.innerHTML = `
        <form class=" text-center create-form" autocomplete="off">
            <div class="flex justify-between">
                <div class="w-[49%] space-y-[20px]">
                    <input name="img" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" placeholder="Enter flag link" >
                    <input name="name" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" placeholder="Enter cuntry name" >
                    <input name="capital" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" placeholder="Enter cuntry capital" >
                </div>
                <div class="w-[49%] space-y-[20px]">
                    <input name="population" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" placeholder="Enter cuntry population" >
                    <input name="region" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" placeholder="Enter cuntry region" >
                </div>
            </div>
            <button type="submit" class="w-[60%] mt-[30px] p-2  rounded-md bg-green-600 text-white font-bold">Create</button>
        </form>
    `
    let elCreateForm = document.querySelector(".create-form")
    elCreateForm.addEventListener("submit", (evt) => {
        evt.preventDefault()
        const data = {
            id: countries[countries.length - 1].id ? countries[countries.length - 1].id +1 : 1,
            img: evt.target.img.value,
            name: evt.target.name.value,
            population: formatPopulation(evt.target.population.value),
            region: evt.target.region.value,
            capital: evt.target.capital.value,
            active:false,
            saved:false
        }
        elCreateForm.children[1].innerHTML = `
            <img class="scale-[2] mx-auto " src="/images/gof.png" alt="Loading" width="25" height="25">
        `
        setTimeout(() => {
            countries.push(data)
            renderCountries(countries, elCountryList)
            set("countries", countries)
            renderSelectOptions(countries, elCountrySelect)
            showModal()
        },1000)
    })

}
// Create  part end

// Update  part start
function handleUpdateCountry(id) {
    showModal(true)
    const updateData = countries.find(item => item.id == id)
    elModalInner.innerHTML =`
        <form class=" text-center update-form" autocomplete="off">
            <div class="flex justify-between">
                <div class="w-[49%] space-y-[20px]">
                    <input value="${updateData.img}" name="img" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" pleceholder="Enter flag link" >
                    <input value="${updateData.name}" name="name" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" pleceholder="Enter cuntry name" >
                    <input value="${updateData.capital}" name="capital" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" pleceholder="Enter cuntry capital" >
                </div>
                <div class="w-[49%] space-y-[20px]">
                    <input value="${updateData.population}" name="population" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" pleceholder="Enter cuntry population" >
                    <input value="${updateData.region}" name="region" class="w-full p-2 rounded-md border-[2px]  border-slate-500" type="text" pleceholder="Enter cuntry region" >
                </div>
            </div>
            <button type="submit" class="w-[60%] mt-[30px] p-2  rounded-md bg-green-600 text-white font-bold">Update</button>
        </form>
    `
        let elUpdateForm = document.querySelector(".update-form")
        elUpdateForm.addEventListener("submit", (evt) => {
        evt.preventDefault()
      
            updateData.img = evt.target.img.value,
            updateData.name = evt.target.name.value,
            updateData.population = evt.target.population.value,
            updateData.region = evt.target.region.value,
            updateData.capital = evt.target.capital.value,
         
        elUpdateForm.children[1].innerHTML = `
            <img class="scale-[2] mx-auto " src="/images/gof.png" alt="Loading" width="25" height="25">
        `
        setTimeout(() => {
            renderCountries(countries, elCountryList)
            set("countries", countries)
            showModal()
        },1000)
    })
}
// Update  part end







