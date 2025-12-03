// Q1 - Paired t-test Data
function downloadQ1() {
    const data = [
        ["Before", "After"],
        [5.08, 5.45],
        [3.92, 4.08],
        [7.09, 7.97],
        [8.77, 6.96],
        [5.69, 5.88],
        [9.23, 8.53],
        [7.44, 7.86],
        [8.22, 8.76],
        [4.34, 4.08],
        [8.53, 9.02],
        [6.50, 6.99],
        [8.42, 8.87],
        [8.33, 8.67],
        [2.67, 2.98],
        [7.83, 7.87]
    ];

    createAndDownloadExcel(data, "Q1_Paired_t-test.xlsx");
}

// Q2 - Independent t-test Data
function downloadQ2() {
    const oldTextbook = [80, 86, 95, 89, 94, 88, 85, 83, 88, 70, 72, 76, 68, 90, 89];
    const newTextbook = [87, 89, 97, 90, 96, 84, 88, 84, 79, 72, 71, 79, 66, 94, 85];

    const data = [["Old Textbook", "New Textbook"]];
    
    for (let i = 0; i < oldTextbook.length; i++) {
        data.push([oldTextbook[i], newTextbook[i]]);
    }

    createAndDownloadExcel(data, "Q2_Independent_t-test.xlsx");
}

// Q3 - Summary Statistics Data
function downloadQ3() {
    const data = [
        ["Group", "n", "Mean", "Std Dev"],
        ["Male", 10, 25.66, 5.67],
        ["Female", 10, 26.34, 5.89]
    ];

    createAndDownloadExcel(data, "Q3_Summary_Statistics.xlsx");
}

// Q4 - One-sample test Data
function downloadQ4() {
    const data = [
        ["Harvard LSAT Scores"],
        ["Sample mean = 550, SD = 37, n = 20, Population mean = 500"]
    ];

    createAndDownloadExcel(data, "Q4_One-sample_test.xlsx");
}

// Helper function to create and download Excel file
function createAndDownloadExcel(data, filename) {
    // Create a new workbook
    const wb = XLSX.utils.book_new();
    
    // Create a worksheet from the data
    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Auto-size columns
    const colWidths = [];
    data.forEach(row => {
        row.forEach((cell, colIndex) => {
            const cellLength = cell ? cell.toString().length : 10;
            if (!colWidths[colIndex] || colWidths[colIndex] < cellLength) {
                colWidths[colIndex] = cellLength;
            }
        });
    });
    
    ws['!cols'] = colWidths.map(width => ({ wch: width + 2 }));
    
    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    
    // Generate Excel file and trigger download
    XLSX.writeFile(wb, filename);
    
    // Visual feedback
    showDownloadFeedback(filename);
}

// Show download feedback
function showDownloadFeedback(filename) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        font-family: 'Inter', sans-serif;
        font-weight: 500;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>Downloaded: ${filename}</span>
        </div>
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}
