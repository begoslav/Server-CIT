fetch("http://63.177.52.218:3000/posts")
  .then(res => res.json())
  .then(data => {
    const postsDiv = document.getElementById("posts");
    data.forEach(post => {
      const el = document.createElement("div");
      el.className = "post";
      el.innerHTML = `
        <h2>${post.title}</h2>
        <p><em>${post.date}</em></p>
        <p>${post.content?.substring(0, 300) || ""}...</p>
      `;
      postsDiv.appendChild(el);
    });
  })
  .catch(err => console.error("Chyba při načítání:", err));
