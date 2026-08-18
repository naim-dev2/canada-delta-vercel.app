const trademarkDatabase = [
    {
        id: "CA-TM-542187",
        name: "JAFOR AHMED",
        owner: "Star Line Specialized Hospital",
        class: "44",
        status: "Published",
        logo: "Images/21046.jpg" // স্টার লাইন হাসপাতালের লোগো
    },
    {
        id: "CA-TM-982143",
        name: "AKASH BONIK",
        owner: "Voyanza Tours",
        class: "39 — Transport; packaging and storage of goods; travel arrangement.",
        status: "Active",
        logo: "Images/21045.jpg" // বানান সংশোধন করে .jpg করা হয়েছে
    },
    {
        id: "CA-TM-110294",
        name: "MUNTASIR FAHAD",
        owner: "Eduvex Global",
        class: "41",
        status: "Active",
        logo: "Images/21044.jpg" // এডুভেক্স গ্লোবালের লোগো
    }
];

function fillSearch(val) {
    document.getElementById("quickSearchInput").value = val;
    handleSearch();
}

function handleSearch() {
    const query = document
        .getElementById("quickSearchInput")
        .value
        .trim()
        .toUpperCase();

    const tableBody = document.getElementById("trademarkTableBody");

    if (!query) {
        alert("Please enter a search term.");
        return;
    }

    const filteredData = trademarkDatabase.filter(item =>
        item.id.toUpperCase().includes(query) ||
        item.name.toUpperCase().includes(query) ||
        item.owner.toUpperCase().includes(query)
    );

    tableBody.innerHTML = "";

    if (filteredData.length > 0) {
        filteredData.forEach(item => {
            tableBody.innerHTML += `
                <tr class="border-b">
                    <td class="p-3">
                        <img src="${item.logo}" alt="${item.owner}" class="w-12 h-12 object-contain rounded border border-gray-200 bg-white" />
                    </td>
                    <td class="p-3 font-medium text-red-600">${item.id}</td>
                    <td class="p-3 font-semibold">${item.name}</td>
                    <td class="p-3">${item.owner}</td>
                    <td class="p-3">${item.class}</td>
                    <td class="p-3">
                        <span class="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
                            ${item.status}
                        </span>
                    </td>
                </tr>
            `;
        });
    } else {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="p-3 text-center text-gray-500">
                    No results found
                </td>
            </tr>
        `;
    }
}
