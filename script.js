let posts = [
    {
        title: "Traveling Tips for 2026",
        category: "Travel",
        author: "Alice",
        likes: 2,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        description: "Discover the best travel tips and safe destinations for 2026.",
        comments: ["Amazing tips!", "Very useful"]
    },
    {
        title: "Top Places to Visit in Europe",
        category: "Travel",
        author: "Michael",
        likes: 7,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        description: "Beautiful destinations across Europe.",
        comments: ["Europe is amazing!", "Must visit"]
    },
    {
        title: "Healthy Eating Habits",
        category: "Health",
        author: "Bob",
        likes: 5,
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
        description: "Simple food habits for a healthier life.",
        comments: ["Nice post", "Loved it"]
    },
    {
        title: "Morning Workout Routine",
        category: "Health",
        author: "Sophia",
        likes: 6,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
        description: "Daily workout plan for students and professionals.",
        comments: ["Great routine!", "Will try tomorrow"]
    },
    {
        title: "Best JavaScript Frameworks",
        category: "Tech",
        author: "Emma",
        likes: 4,
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
        description: "Explore the most widely used JavaScript frameworks for modern web development.",
        comments: ["React is my favorite!", "Very informative"]
    },
    {
        title: "Mental Wellness Tips",
        category: "Health",
        author: "Olivia",
        likes: 5,
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
        description: "Simple habits to reduce stress and improve your daily mental wellness.",
        comments: ["Helpful tips", "Loved this post"]
    },
    {
        title: "Top Programming Languages",
        category: "Tech",
        author: "John",
        likes: 8,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
        description: "Best programming languages to learn in 2026.",
        comments: ["Python is best!", "Great info"]
    },
    {
        title: "AI in Daily Life",
        category: "Tech",
        author: "Priya",
        likes: 9,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
        description: "How AI is changing our everyday life.",
        comments: ["Interesting!", "Future tech"]
    }
];

let currentSlide = 0;
let autoSlideInterval;

function showRegister(){
    document.getElementById("loginPage").style.display="none";
    document.getElementById("registerPage").style.display="flex";
}

function showLogin(){
    document.getElementById("registerPage").style.display="none";
    document.getElementById("loginPage").style.display="flex";
}

function registerUser(){
    localStorage.setItem("user", registerUsername.value);
    localStorage.setItem("pass", registerPassword.value);
    alert("Registration successful");
    showLogin();
}

function login(){
    let user = username.value;
    let pass = password.value;

    if(user===localStorage.getItem("user") &&
       pass===localStorage.getItem("pass")){
        loginPage.style.display="none";
        blogPage.style.display="block";
        adminBtn.innerText = "👤 " + user;
        adminBtn.style.background="linear-gradient(90deg,#ff9800,#ff5722)";
        adminBtn.style.color="white";
        adminBtn.style.fontWeight="bold";
        adminBtn.style.borderRadius="100px";
        adminBtn.style.padding="10px 18px";
        adminBtn.style.boxShadow="0 4px 10px rgba(0,0,0,0.2)";
        renderPosts();
        renderSlider();
        startAutoSlide();
    } else {
        alert("Invalid username or password");
    }
}

function logout(){
    blogPage.style.display="none";
    loginPage.style.display="flex";
}

function renderPosts(data=posts){
    let cards = "";

    data.forEach((post,index)=>{
        cards += `
        <div class="card">
            <img src="${post.image}">
            <div class="card-content">
                <h3>${post.title}</h3>
                <span class="tag">${post.category}</span>
                <p>${post.description}</p>
                <p><b>By:</b> ${post.author}</p>
                <p><b>Likes:</b> ${post.likes}</p>
                <button class="primary-btn" onclick="likePost(${index})">Like</button>
                <button class="success-btn" onclick="addComment(${index})">Comment</button>
                ${post.comments.map(c=>`<div class="comment-box">${c}</div>`).join("")}
            </div>
        </div>`;
    });

    blogContainer.innerHTML = cards;
}

function likePost(index){
    posts[index].likes++;
    renderPosts();
    renderSlider();
}

function addComment(index){
    let comment = prompt("Enter comment");
    if(comment){
        posts[index].comments.push(comment);
        renderPosts();
    }
}

function filterPosts(category){
    if(category==="All"){
        renderPosts();
    } else {
        renderPosts(posts.filter(post=>post.category===category));
    }
}

function openModal(){
    postModal.style.display="flex";
}

function closeModal(){
    postModal.style.display="none";
}

function publishPost(){
    posts.unshift({
        title:title.value,
        category:category.value,
        author:"Admin",
        image:image.value,
        description:description.value,
        likes:0,
        comments:[]
    });

    closeModal();
    renderPosts();
    renderSlider();
}

function renderSlider(){
    let slides = "";

    posts.forEach((post,index)=>{
        slides += `
        <div class="slide" onclick="openPostFromSlide(${index})">
            <img src="${post.image}">
            <div class="slide-content">
                <h4>${post.title}</h4>
                <span class="tag">${post.category}</span>
                <p>${post.description.substring(0,60)}...</p>
            </div>
        </div>`;
    });

    sliderContainer.innerHTML = slides;
}

function openPostFromSlide(index){
    let post = posts[index];

    viewImage.src = post.image;
    viewTitle.innerText = post.title;
    viewCategory.innerText = post.category;
    viewAuthor.innerText = post.author;
    viewDescription.innerText = post.description;

    viewPostModal.style.display="flex";
}

function closeViewPost(){
    viewPostModal.style.display="none";
}

function nextSlide(){
    currentSlide++;
    if(currentSlide > posts.length - 1){
        currentSlide = 0;
    }

    sliderContainer.scrollLeft =
        currentSlide * (sliderContainer.offsetWidth / 3 + 20);
}

function startAutoSlide(){
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 2000);
}

renderSlider();