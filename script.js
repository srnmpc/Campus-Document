
// Campus Document Management System

let documents = [];

function uploadDocument() {
    const docName = document.getElementById("docName").value;
    const category = document.getElementById("category").value;
    const fileInput = document.getElementById("fileInput");

    if (docName === "" || category === "" || fileInput.files.length === 0) {
        alert("Please fill all details!");
        return;
    }

    const file = fileInput.files[0];

    const documentData = {
        name: docName,
        category: category,
        file: file
    };

    documents.push(documentData);

    displayDocuments();

    document.getElementById("docName").value = "";
    document.getElementById("category").value = "";
    fileInput.value = "";

    alert("Document uploaded successfully!");
}

function displayDocuments() {
    const documentList = document.getElementById("documentList");

    documentList.innerHTML = "";

    documents.forEach(function(doc, index) {

        const div = document.createElement("div");
        div.className = "document";

        const heading = document.createElement("h3");
        heading.textContent = doc.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + doc.category;

        const download = document.createElement("a");
        download.textContent = "Download Document";
        download.href = URL.createObjectURL(doc.file);
        download.download = doc.file.name;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            deleteDocument(index);
        };

        div.appendChild(heading);
        div.appendChild(category);
        div.appendChild(download);
        div.appendChild(document.createElement("br"));
        div.appendChild(deleteButton);

        documentList.appendChild(div);
    });
}

function deleteDocument(index) {
    documents.splice(index, 1);
    displayDocuments();

    alert("Document deleted successfully!");
}

function searchDocuments() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const items = document.querySelectorAll(".document");

    items.forEach(function(item) {
        if (item.textContent.toLowerCase().includes(searchValue)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}
