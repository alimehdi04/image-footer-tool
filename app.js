async function upload() {
    const image = document.getElementById('imageInput').files[0];
    const logo = document.getElementById('logoInput').files[0];

    if (!image || !logo) {
        alert("Upload both image and logo");
        return;
    }

    const formData = new FormData();
    formData.append('image', image);
    formData.append('logo', logo);

    const res = await fetch('http://localhost:3000/upload', {
        method: 'POST',
        body: formData
    });

    const data = await res.json();

    document.getElementById('result').innerHTML = `
        <img src="${data.url}" width="300"/><br>
        <a href="${data.url}" download>Download</a>
    `;
}