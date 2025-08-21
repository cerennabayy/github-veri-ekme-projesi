const searchGithub = async () => {
    const username = document.getElementById("searchInput").value;

    const response = await fetch(`https://api.github.com/users/${username}`);
    const detailsContainer = document.querySelector(".details");
    const data = await response.json();

    if (response.ok) {
        detailsContainer.style.display = "flex";
        document.getElementById("result").innerHTML = `
        <div class="profile">
            <div class="profile-image">
                <img src="${data.avatar_url}" alt="Profile Avatar"/>
            </div>
            <div class="profile-details">
                <h2 class="name">${data.name || data.login}</h2>
                <p class="username">@${data.login}</p>
                <p class="bio">${data.bio || "Hesapta bio bilgisi yok"}</p>
                
                <div class="stats">
                    <div>
                        <div class="stats-name">Public Repo Sayısı</div>
                        <div class="stats-value">${data.public_repos}</div>
                    </div>
                    <div>
                        <div class="stats-name">Takipçi</div>
                        <div class="stats-value">${data.followers}</div>
                    </div>
                    <div>
                        <div class="stats-name">Takip Edilen</div>
                        <div class="stats-value">${data.following}</div>
                    </div>
                </div>

                <div class="media">
                    <p>
                        <span class="media-name">Website:</span>
                        <span class="media-value">${data.blog || "Bilgi yok"}</span>
                    </p>

                    <p>
                        <span class="media-name">Twitter:</span>
                        <span class="media-value">${data.twitter_username || "Bilgi yok"}</span>
                    </p>

                    <p>
                        <span class="media-name">Şirket:</span>
                        <span class="media-value">${data.company || "Bilgi yok"}</span>
                    </p>
                </div>
            </div>
        </div>
        `;
    } else {
        detailsContainer.style.display = "none";
        document.getElementById("result").innerHTML = `<p>Kullanıcı bulunamadı!</p>`;
    }
};

