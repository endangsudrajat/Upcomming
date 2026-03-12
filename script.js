const stationData = [
    { name: "Anjatan First Mile Hub", area: "Indramayu", created: 0 },
    { name: "Haurgeulis First Mile Hub", area: "Indramayu", created: 7 },
    { name: "Kandanghaur First Mile Hub", area: "Indramayu", created: 32 },
    { name: "Kroya Indramayu First Mile Hub", area: "Indramayu", created: 5 },
    { name: "Patrol First Mile Hub", area: "Indramayu", created: 4 },
    { name: "Trisi Terisi First Mile Hub", area: "Indramayu", created: 21 },
    { name: "Gantar First Mile Hub", area: "Indramayu", created: 1 },
    { name: "Widasari First Mile Hub", area: "Indramayu", created: 88 },
    { name: "Sindang First Mile Hub", area: "Indramayu", created: 46 },
    { name: "Karangampel First Mile Hub", area: "Indramayu", created: 101 },
    { name: "Sliyeg First Mile Hub", area: "Indramayu", created: 5 },
    { name: "Indramayu First Mile Hub", area: "Indramayu", created: 396 },
    { name: "Bongas First Mile Hub", area: "Indramayu", created: 0 },
    { name: "Kertasemaya First Mile Hub", area: "Indramayu", created: 159 },
    { name: "Bungursari First Mile Hub", area: "Purwakarta", created: 151 },
    { name: "Plered First Mile Hub", area: "Purwakarta", created: 654 },
    { name: "Purwakarta First Mile Hub", area: "Purwakarta", created: 441 },
    { name: "Sukatani First Mile Hub", area: "Purwakarta", created: 16 },
    { name: "Pondok Salam First Mile Hub", area: "Purwakarta", created: 0 },
    { name: "Jatiluhur First Mile Hub", area: "Purwakarta", created: 73 },
    { name: "Purwakarta 2 First Mile Hub", area: "Purwakarta", created: 74 },
    { name: "Cibogo First Mile Hub", area: "Purwakarta", created: 2 },
    { name: "Ciasem First Mile Hub", area: "Subang", created: 44 },
    { name: "Cisalak First Mile Hub", area: "Subang", created: 17 },
    { name: "Jalancagak First Mile Hub", area: "Subang", created: 33 },
    { name: "Pagaden First Mile Hub", area: "Subang", created: 5 },
    { name: "Pamanukan First Mile Hub", area: "Subang", created: 34 },
    { name: "Purwadadi First Mile Hub", area: "Subang", created: 37 },
    { name: "Subang First Mile Hub", area: "Subang", created: 71 },
    { name: "Cipeundeuy First Mile Hub", area: "Subang", created: 2 },
    { name: "Cipunagara First Mile Hub", area: "Subang", created: 46 },
    { name: "Patokbeusi First Mile Hub", area: "Subang", created: 5 },
    { name: "Binong First Mile Hub", area: "Subang", created: 8 },
    { name: "Kalijati First Mile Hub", area: "Subang", created: 0 },
    { name: "Pusakanagara First Mile Hub", area: "Subang", created: 0 }
];

$(document).ready(function() {
    // Calculate Summary Data per Area
    const summary = stationData.reduce((acc, item) => {
        if (!acc[item.area]) {
            acc[item.area] = { stations: 0, created: 0 };
        }
        acc[item.area].stations += 1;
        acc[item.area].created += item.created;
        return acc;
    }, {});

    // Render Summary Cards
    const summaryHtml = Object.keys(summary).map(area => `
        <div class="summary-card">
            <h3>Area: ${area}</h3>
            <div class="stats-row">
                <div class="stat-item">
                    <span class="stat-value">${summary[area].stations}</span>
                    <span class="stat-label">Total Stations</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${summary[area].created.toLocaleString()}</span>
                    <span class="stat-label">Total Created</span>
                </div>
            </div>
        </div>
    `).join('');
    
    $('#summaryCards').html(summaryHtml);

    const table = $('#stationTable').DataTable({
        data: stationData,
        columns: [
            { 
                data: 'name',
                render: function(data, type, row) {
                    return `<span class="triangle-icon">▶</span><span class="station-name">${data}</span>`;
                }
            },
            { data: 'area' },
            { 
                data: 'created',
                className: 'text-right'
            }
        ],
        pageLength: 10,
        responsive: true,
        order: [[2, 'desc']], 
        language: {
            search: "Search:",
            searchPlaceholder: "",
            lengthMenu: "_MENU_ entries per page",
            info: "Showing _START_ to _END_ of _TOTAL_ entries",
            paginate: {
                first: "«",
                last: "»",
                next: "›",
                previous: "‹"
            }
        },
        pagingType: "full_numbers"
    });
});
