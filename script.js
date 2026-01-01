const loadPosts = async () => {
  try {
    const response = await fetch('https://dev.to/api/articles');

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    const container = document.getElementById('posts');

    data.slice(0,5).forEach(post => {
        const article = document.createElement('article');
        article.className = 'post';

        const date = new Date(post.published_at);

        console.log(post.published_at)

        const formattedDate = date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
            
        article.innerHTML = `
        <div class="content">
            <div class="meta">
                <div class="user_info">
                    <img src="${post.user.profile_image}" alt="">
                    <span class="name">${post.user.name}</span>
                    <span class="time">${formattedDate} </span>
                </div>
            </div>

            <h2>${post.title}</h2>
            <p id="desc">${post.description || ' '}</p>

            <div class="tags">
                <div class="info">
                    <span class="tag">${post.tag_list[0]}</span>
                    <span class="time">${post.reading_time_minutes} min read</span>
                </div>
                <div class="actions">
                    <div class="tab">
                        <img src="./assets/like.svg" alt="">${post.positive_reactions_count}
                        <img src="./assets/comment.svg" alt="">${post.comments_count}
                    </div>
                </div>
            </div>
        </div>
        <img class="preview" src="${post.social_image}" alt="">
        `;

        console.log(article)
        container.appendChild(article);
        
        article.addEventListener('click', () => {
            window.location.href = `post.html?post=${post.id}`;
            });
    });

  } catch (error) {
    console.error('Ошибка загрузки:', error);
  }
};

loadPosts();
