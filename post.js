 const loadPost = async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get('post');

  if (!postId) {
    console.log('Id не найден');
    return;
  }

  try {
    const response = await fetch(`https://dev.to/api/articles/${postId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const post = await response.json();
    const container = document.getElementById('posts');

      const article = document.createElement('article');
      article.className = 'post1';

      const date = new Date(post.published_at);

      console.log(post.published_at)

      const formattedDate = date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

      console.log(formattedDate)

      article.innerHTML = `
        <div class="content">
            <div class="meta">
                <div class="user_info">
                    <img src="${post.user.profile_image}" alt="">
                    <span class="name">${post.user.name}</span>
                    <span class="time">${formattedDate} </span>
                </div>
                <div class="social_media">
                    <a href="https://www.linkedin.com/"><img src="./assets/Icon.svg" alt="" srcset=""></a>
                    <a href="https://www.facebook.com/"><img src="./assets/Icon (2).svg" alt="" srcset=""></a>
                    <a href="https://x.com/${post.user.twitter_username}"><img src="./assets/Icon (1).svg" alt="" srcset=""></a>
                </div>
            </div>
        </div>

        <h2>${post.title}</h2>
        <p>${post.description || ' '}</p>

        <img class="preview1" src="${post.social_image}" alt="">

            <div class="tags">
              <div class="actions">
                <div class="tab">
                    <img src="./assets/like.svg" alt="">${post.positive_reactions_count}
                    <img src="./assets/comment.svg" alt="">${post.comments_count}
                </div>
              </div>
            </div>
      </div>
      `;

      console.log(article)
      container.appendChild(article);

  } catch (error) {
    document.body.innerHTML = ('Ошибка загрузки поста', error);
  }
}

loadPost()