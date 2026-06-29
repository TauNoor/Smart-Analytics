document.addEventListener('DOMContentLoaded', function() {
        // --- Lazy Loading and Sorting State ---
        let tableDisplayIndex = 0; // Start index for lazy loading
        const PAGE_SIZE = 50; // Number of rows to show per page
        let tableSortState = { column: null, direction: 'default' }; // {column: idx, direction: 'default'|'asc'|'desc'}

    // DOM Elements - Upload
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('errorMessage');
    
    // DOM Elements - Table
    const tableSection = document.getElementById('tableSection');
    const headerRow = document.getElementById('headerRow');
    const tableBody = document.getElementById('tableBody');
    const totalRows = document.getElementById('totalRows');
    const fileName = document.getElementById('fileName');
    
    // DOM Elements - Reset
    const btnReset = document.getElementById('btnReset');
    
    // DOM Elements - API Key
    const apiKeySection = document.getElementById('apiKeySection');
    const apiKeyInput = document.getElementById('apiKeyInput');
    const btnSaveAPIKey = document.getElementById('btnSaveAPIKey');
    const apiStatus = document.getElementById('apiStatus');
    
    // DOM Elements - Visualization
    const visualizationSection = document.getElementById('visualizationSection');
    const chartSection = document.getElementById('chartSection');
    const queryPrompt = document.getElementById('queryPrompt');
    const btnGenerate = document.getElementById('btnGenerate');
    const loadingViz = document.getElementById('loadingViz');
    const errorViz = document.getElementById('errorViz');
    const chartContainer = document.getElementById('chartContainer');
    const suggestedQuestions = document.getElementById('suggestedQuestions');
    const suggestion1 = document.getElementById('suggestion1');
    const suggestion2 = document.getElementById('suggestion2');
    const suggestion3 = document.getElementById('suggestion3');

    // State
    let currentData = null;
    let currentHeaders = null;
    let chartInstance = null;
    let apiKey = localStorage.getItem('openai_api_key') || '';

    // Filter state
    let shuffledData = null;
    let originalFullData = null;
    let currentFilteredData = null;  // Store currently filtered shuffled data
    let activeFilter = null;
    let columnDataTypes = {};
    let currentChartConfig = null;  // Store chart metadata for filtering
    let currentModalColumn = null;  // Track which column's filter is open
    const filterSection = document.getElementById('filterSection');
    const filterPanelsContainer = document.getElementById('filterPanelsContainer');
    const filterSearchInput = document.getElementById('filterSearchInput');
    const filterModalOverlay = document.getElementById('filterModalOverlay');
    const filterModal = document.getElementById('filterModal');
    const filterModalTitle = document.getElementById('filterModalTitle');
    const filterModalContent = document.getElementById('filterModalContent');
    const filterModalApply = document.getElementById('filterModalApply');
    const filterModalClear = document.getElementById('filterModalClear');
    const filterModalClose = document.getElementById('filterModalClose');
    const filterModalClose2 = document.getElementById('filterModalClose2');

    // Initialize API key display
    if (apiKey) {
        apiKeyInput.value = '••••••••••••••••';
        apiStatus.textContent = '✓ API Key saved';
        apiStatus.className = 'api-status success';
    }

    // Handle file input change
    fileInput.addEventListener('change', function(e) {
        if (e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    });

    // Handle drag and drop
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    // Click to select file
    uploadArea.addEventListener('click', function(e) {
        fileInput.click();
    });

    // Reset button
    btnReset.addEventListener('click', function() {
        resetForm();
    });

    // Save API Key
    btnSaveAPIKey.addEventListener('click', function() {
        const key = apiKeyInput.value.trim();
        if (!key || key.startsWith('••••')) {
            if (!key && !apiKey) {
                apiStatus.textContent = '✗ Please enter an API key';
                apiStatus.className = 'api-status error';
            }
            return;
        }
        
        if (!key.startsWith('sk-')) {
            apiStatus.textContent = '✗ Invalid OpenAI API key format';
            apiStatus.className = 'api-status error';
            return;
        }

        localStorage.setItem('openai_api_key', key);
        apiKey = key;
        apiKeyInput.value = '••••••••••••••••';
        apiStatus.textContent = '✓ API Key saved successfully!';
        apiStatus.className = 'api-status success';
        
        // Check if we can generate suggestions
        checkAndGenerateSuggestions();
    });

    // Generate visualization
    btnGenerate.addEventListener('click', function() {
        const query = queryPrompt.value.trim();
        
        if (!query) {
            showErrorViz('Please enter a query');
            return;
        }

        if (!apiKey) {
            showErrorViz('Please save your OpenAI API key first');
            return;
        }

        if (!currentData || !currentHeaders) {
            showErrorViz('No data available. Please upload a CSV file first.');
            return;
        }

        generateVisualization(query);
    });

    // Handle file upload
    function handleFile(file) {
        // Clear previous errors
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';

        // Validate file type
        if (!file.name.endsWith('.csv')) {
            showError('Please upload a CSV file');
            return;
        }

        // Validate file size (5MB limit for security)
        if (file.size > 5 * 1024 * 1024) {
            showError('File size must be less than 5MB');
            return;
        }

        // Show loading state
        uploadArea.style.display = 'none';
        loading.style.display = 'block';
        tableSection.style.display = 'none';

        // Create FormData and upload
        const formData = new FormData();
        formData.append('file', file);

        fetch('/upload', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            loading.style.display = 'none';

            if (data.success) {
                fileName.textContent = file.name;
                currentData = data.data;
                currentHeaders = data.headers;
                displayData(data);
            } else {
                showError(data.error || 'An error occurred while processing the file');
                uploadArea.style.display = 'block';
            }
        })
        .catch(error => {
            loading.style.display = 'none';
            showError('Error uploading file: ' + error.message);
            uploadArea.style.display = 'block';
        });
    }

    // Display data in table
    function displayData(data) {

        // Clear previous data
        headerRow.innerHTML = '';
        tableBody.innerHTML = '';
        tableDisplayIndex = 0;
        tableSortState = { column: null, direction: 'default' };

        // Store data for lazy loading and sorting (BEFORE rendering!)
        tableBody._allRows = data.data;
        tableBody._sortedRows = null;
        tableBody._sortCol = null;
        tableBody._sortDir = 'default';

        // --- Create sortable header row ---
        data.headers.forEach((header, idx) => {
            const th = document.createElement('th');
            th.textContent = header || 'Column';
            th.style.cursor = 'pointer';
            th.setAttribute('data-col-idx', idx);
            th.setAttribute('data-sort', 'default');
            th.title = 'Click to sort';
            th.addEventListener('click', function() {
                handleHeaderSort(idx, th);
            });
            headerRow.appendChild(th);
        });

        // --- Render first PAGE_SIZE rows ---
        renderTableRows(data.data, 0, PAGE_SIZE);

        // --- Add 'Load the next 50 rows' button for manual lazy loading ---
        addLoadMoreButton();

        // Update total rows
        totalRows.textContent = data.total_rows;

        // Show sections
        tableSection.style.display = 'block';
        apiKeySection.style.display = 'block';
        visualizationSection.style.display = 'block';
        // Check if we can generate suggestions (both file and API key exist)
        checkAndGenerateSuggestions();
    }

    function updateLoadMoreButton() {
            const btn = document.getElementById('loadMoreRowsBtn');
            if (!btn) return;
            const rows = tableBody._sortedRows || tableBody._allRows;
            if (tableDisplayIndex < rows.length) {
                btn.style.display = 'block';
            } else {
                btn.style.display = 'none';
            }
        }

    function addLoadMoreButton() {
            let btn = document.getElementById('loadMoreRowsBtn');
            if (!btn) {
                btn = document.createElement('button');
                btn.id = 'loadMoreRowsBtn';
                btn.textContent = 'Load the next 50 rows';
                btn.style.display = 'none';
                btn.style.margin = '16px auto';
                btn.style.padding = '10px 24px';
                btn.style.fontSize = '14px';
                btn.style.fontWeight = '600';
                btn.style.background = '#f0ede9';
                btn.style.border = '1px solid #d9d6d0';
                btn.style.borderRadius = '4px';
                btn.style.cursor = 'pointer';
                btn.addEventListener('click', function() {
                    const rows = tableBody._sortedRows || tableBody._allRows;
                    renderTableRows(rows, tableDisplayIndex, PAGE_SIZE);
                });
                // Insert after the table
                const tableWrapper = tableBody.parentElement;
                tableWrapper.parentElement.appendChild(btn);
            }
            updateLoadMoreButton();
        }

    // --- Render a chunk of table rows (for lazy loading) ---
    function renderTableRows(rows, start, count) {
        const fragment = document.createDocumentFragment();
        for (let i = start; i < Math.min(start + count, rows.length); i++) {
            const tr = document.createElement('tr');
            rows[i].forEach(cell => {
                const td = document.createElement('td');
                td.textContent = cell || '';
                tr.appendChild(td);
            });
            fragment.appendChild(tr);
        }
        tableBody.appendChild(fragment);
        tableDisplayIndex = start + count;
        // After rendering, update the load more button
        updateLoadMoreButton();
    }

    // --- Handle lazy loading on scroll ---
    function handleTableScroll(e) {
        // No longer used: replaced by button-based loading
    }

    // --- Handle sorting when header is clicked ---
    function handleHeaderSort(colIdx, th) {
        // Cycle sort direction: default -> asc -> desc -> default
        let dir = th.getAttribute('data-sort');
        let newDir = dir === 'default' ? 'asc' : dir === 'asc' ? 'desc' : 'default';
        // Reset all headers
        Array.from(headerRow.children).forEach(h => {
            h.setAttribute('data-sort', 'default');
            h.textContent = h.textContent.replace(/\s*[▲▼]$/, '');
        });
        // Set arrow
        if (newDir === 'asc') th.textContent += ' ▲';
        if (newDir === 'desc') th.textContent += ' ▼';
        th.setAttribute('data-sort', newDir);

        // Sort data
        let rows = tableBody._allRows.slice();
        if (newDir === 'asc') {
            rows.sort((a, b) => compareCells(a[colIdx], b[colIdx]));
        } else if (newDir === 'desc') {
            rows.sort((a, b) => compareCells(b[colIdx], a[colIdx]));
        }
        tableBody._sortedRows = (newDir === 'default') ? null : rows;
        tableBody._sortCol = colIdx;
        tableBody._sortDir = newDir;

        // Clear and render first PAGE_SIZE rows of sorted data
        tableBody.innerHTML = '';
        tableDisplayIndex = 0;
        renderTableRows(tableBody._sortedRows || tableBody._allRows, 0, PAGE_SIZE);
    }

    // --- Compare function for sorting cells (numeric or string) ---
    function compareCells(a, b) {
        // Try numeric comparison first
        let an = parseFloat(a), bn = parseFloat(b);
        if (!isNaN(an) && !isNaN(bn)) return an - bn;
        // Fallback to string comparison
        return (a || '').localeCompare(b || '');
    }

    // Check if both file and API key exist, then generate suggestions
    function checkAndGenerateSuggestions() {
        if (currentData && currentHeaders && apiKey) {
            generateAISuggestedQuestions();
        }
    }

    // Generate suggested questions using LLM
    function generateAISuggestedQuestions() {
        // Get a sample of data and column names for context
        const columnNames = currentHeaders.join(', ');
        const sampleData = currentData.slice(0, Math.min(5, currentData.length)); // Get first 5 rows
        
        fetch('/api/suggest-questions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                headers: currentHeaders,
                sample_data: sampleData,
                api_key: apiKey
            })
        })
        .then(response => response.json())
        .then(result => {
            if (result.success && result.questions && result.questions.length >= 3) {
                suggestion1.textContent = result.questions[0];
                suggestion2.textContent = result.questions[1];
                suggestion3.textContent = result.questions[2];
                suggestedQuestions.style.display = 'block';
            }
        })
        .catch(error => {
            console.error('Error generating suggestions:', error);
            // Silently fail - suggestions are optional
        });
    }

    // Handle suggestion button clicks
    suggestion1.addEventListener('click', function() {
        queryPrompt.value = suggestion1.textContent;
        queryPrompt.focus();
    });

    suggestion2.addEventListener('click', function() {
        queryPrompt.value = suggestion2.textContent;
        queryPrompt.focus();
    });

    suggestion3.addEventListener('click', function() {
        queryPrompt.value = suggestion3.textContent;
        queryPrompt.focus();
    });

    function generateVisualization(query) {
        loadingViz.style.display = 'block';
        errorViz.style.display = 'none';
        chartContainer.style.display = 'none';
        chartSection.style.display = 'block';

        fetch('/api/visualize', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query: query,
                headers: currentHeaders,
                data: currentData,
                api_key: apiKey
            })
        })
        .then(response => response.json())
        .then(result => {
            loadingViz.style.display = 'none';

            if (result.success) {
                // Store the shuffled data for filter type detection
                shuffledData = result.shuffled_data || [];
                originalFullData = currentData;
                
                renderChart(result.chart_data, result.chart_type);
                chartContainer.style.display = 'block';
            } else {
                showErrorViz(result.error || 'Failed to generate visualization');
            }
        })
        .catch(error => {
            loadingViz.style.display = 'none';
            showErrorViz('Error: ' + error.message);
        });
    }

    // Render chart using Chart.js
    function renderChart(chartData, chartType) {
        // Check if Chart.js is loaded
        if (typeof Chart === 'undefined') {
            showErrorViz('Chart.js library failed to load. Please refresh the page and try again.');
            return;
        }

        // Store chart configuration for filtering
        currentChartConfig = {
            type: chartData.type,
            var_x: chartData.var_x,
            var_y: chartData.var_y,
            title: chartData.title
        };

        const ctx = document.getElementById('chart').getContext('2d');
        
        if (chartInstance) {
            chartInstance.destroy();
        }

        // Determine if this is a pie/doughnut chart (doesn't have X-Y axes)
        const isPieChart = chartData.type === 'pie' || chartData.type === 'doughnut';
        
        // Build scales configuration with axis labels
        let scalesConfig = undefined;
        if (!isPieChart) {
            scalesConfig = {
                x: {
                    title: {
                        display: true,
                        text: chartData.var_x || 'Variable X',
                        font: {
                            weight: 'bold',
                            size: 12
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: chartData.var_y || 'Variable Y',
                        font: {
                            weight: 'bold',
                            size: 12
                        }
                    }
                }
            };
        }

        chartInstance = new Chart(ctx, {
            type: chartData.type || chartType.toLowerCase(),
            data: chartData.data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: chartData.title || 'Data Visualization'
                    }
                },
                scales: scalesConfig
            }
        });

        // Render filter panels and setup search after chart is created
        renderFilterPanels();
        setupFilterSearch();
    }

    // Show error message
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }

    function showErrorViz(message) {
        errorViz.textContent = message;
        errorViz.style.display = 'block';
    }

    // Reset form
    function resetForm() {
        fileInput.value = '';
        uploadArea.style.display = 'block';
        tableSection.style.display = 'none';
        apiKeySection.style.display = 'none';
        visualizationSection.style.display = 'none';
        chartSection.style.display = 'none';
        filterSection.style.display = 'none';
        errorMessage.style.display = 'none';
        errorViz.style.display = 'none';
        chartContainer.style.display = 'none';
        suggestedQuestions.style.display = 'none';
        headerRow.innerHTML = '';
        tableBody.innerHTML = '';
        queryPrompt.value = '';
        currentData = null;
        currentHeaders = null;
        shuffledData = null;
        originalFullData = null;
        currentFilteredData = null;
        activeFilter = null;
        currentChartConfig = null;
        currentModalColumn = null;
        columnDataTypes = {};
        filterPanelsContainer.innerHTML = '';
        filterSearchInput.value = '';
        filterModalOverlay.style.display = 'none';
        filterModal.style.display = 'none';
        filterModalContent.innerHTML = '';
        if (chartInstance) {
            chartInstance.destroy();
            chartInstance = null;
        }
    }

    // --- FILTER DETECTION & RENDERING ---

    /**
     * Detect the data type of a column based on shuffled data sample
     * Returns: {type: 'numeric'|'categorical'|'text', stats: {...}}
     */
    function detectColumnType(colIdx) {
        if (!shuffledData || shuffledData.length === 0) return { type: 'text', stats: {} };

        const values = shuffledData.map(row => row[colIdx]).filter(v => v !== undefined && v !== null && v !== '');
        if (values.length === 0) return { type: 'text', stats: {} };

        // Count numeric values
        const numericValues = values.map(v => parseFloat(v)).filter(v => !isNaN(v));
        const numericRatio = numericValues.length / values.length;

        // If >80% are numeric, treat as numeric
        if (numericRatio > 0.8) {
            const minVal = Math.min(...numericValues);
            const maxVal = Math.max(...numericValues);
            return {
                type: 'numeric',
                stats: { minVal, maxVal, count: numericValues.length }
            };
        }

        // Count unique values for categorical detection
        const uniqueValues = [...new Set(values)];
        
        // If <20 unique values, treat as categorical
        if (uniqueValues.length < 20) {
            return {
                type: 'categorical',
                stats: { uniqueValues: uniqueValues.slice(0, 100), count: uniqueValues.length }
            };
        }

        // Otherwise treat as text
        return { type: 'text', stats: { count: values.length } };
    }

    /**
     * Render filter panels for all columns
     */
    function renderFilterPanels() {
        if (!currentHeaders || !shuffledData) {
            filterSection.style.display = 'none';
            return;
        }

        // Clear previous panels and search
        filterPanelsContainer.innerHTML = '';
        filterSearchInput.value = '';
        columnDataTypes = {};
        currentFilteredData = shuffledData.slice();  // Initialize with full shuffled data

        // Detect all column types
        for (let i = 0; i < currentHeaders.length; i++) {
            columnDataTypes[currentHeaders[i]] = detectColumnType(i);
        }

        // Create filter panels for each column
        currentHeaders.forEach((header, idx) => {
            const panelHTML = buildFilterPanel(header, idx);
            filterPanelsContainer.insertAdjacentHTML('beforeend', panelHTML);
        });

        // Attach event listeners to all panel headers - open modal instead of expanding inline
        document.querySelectorAll('.filter-panel-header').forEach(header => {
            header.addEventListener('click', function() {
                const panel = this.closest('.filter-panel');
                const columnName = panel.getAttribute('data-column');
                openFilterModal(columnName);
            });
        });

        // Modal button listeners
        filterModalApply.addEventListener('click', function() {
            applyFilterFromPanel(currentModalColumn);
            closeFilterModal();
        });

        filterModalClear.addEventListener('click', function() {
            clearFilterFromModal();
        });

        filterModalClose.addEventListener('click', closeFilterModal);
        filterModalClose2.addEventListener('click', closeFilterModal);
        filterModalOverlay.addEventListener('click', closeFilterModal);

        // Prevent modal close when clicking inside modal
        filterModal.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        // Update row count display (based on shuffled data, max 100 rows)
        document.getElementById('totalFilterableRows').textContent = shuffledData.length;
        document.getElementById('filteredRowCount').textContent = shuffledData.length;

        filterSection.style.display = 'block';
    }

    /**
     * Setup filter search functionality
     */
    function setupFilterSearch() {
        filterSearchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const allPanels = document.querySelectorAll('.filter-panel');

            allPanels.forEach(panel => {
                const columnName = panel.getAttribute('data-column').toLowerCase();
                if (searchTerm === '' || columnName.includes(searchTerm)) {
                    panel.classList.remove('hidden');
                } else {
                    panel.classList.add('hidden');
                }
            });
        });
    }

    /**
     * Open filter modal for a column
     */
    function openFilterModal(columnName) {
        currentModalColumn = columnName;
        const columnIdx = currentHeaders.indexOf(columnName);
        const dataType = columnDataTypes[columnName];

        // Set modal title
        filterModalTitle.textContent = columnName;

        // Build filter content based on type
        let filterContent = '';
        if (dataType.type === 'numeric') {
            filterContent = buildNumericFilter(columnIdx, dataType.stats);
        } else if (dataType.type === 'categorical') {
            filterContent = buildCategoricalFilter(columnIdx, dataType.stats);
        } else {
            filterContent = buildTextFilter(columnIdx);
        }

        filterModalContent.innerHTML = filterContent;
        filterModalOverlay.style.display = 'block';
        filterModal.style.display = 'flex';
    }

    /**
     * Close filter modal
     */
    function closeFilterModal() {
        filterModalOverlay.style.display = 'none';
        filterModal.style.display = 'none';
        currentModalColumn = null;
    }

    /**
     * Clear filter inputs in modal
     */
    function clearFilterFromModal() {
        if (!currentModalColumn) return;
        const dataType = columnDataTypes[currentModalColumn].type;

        if (dataType === 'numeric') {
            const minInput = filterModalContent.querySelector('.filter-min');
            const maxInput = filterModalContent.querySelector('.filter-max');
            const stats = columnDataTypes[currentModalColumn].stats;
            minInput.value = stats.minVal;
            maxInput.value = stats.maxVal;
        } else if (dataType === 'categorical') {
            filterModalContent.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                cb.checked = true;
            });
        } else {
            filterModalContent.querySelector('.filter-operator').value = 'contains';
            filterModalContent.querySelector('.text-input').value = '';
        }
    }

    /**
     * Build filter panel HTML for a column
     * Now just shows header as clickable item, content loads in modal
     */
    function buildFilterPanel(columnName, columnIdx) {
        const dataType = columnDataTypes[columnName];

        return `
            <div class="filter-panel" data-column="${columnName}" data-type="${dataType.type}">
                <div class="filter-panel-header">
                    <span class="filter-panel-title">
                        ${columnName}
                        <span class="filter-panel-badge">${dataType.type}</span>
                    </span>
                    <div class="filter-panel-controls">
                        <button class="filter-panel-toggle">
                            <span class="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Build numeric range filter HTML
     */
    function buildNumericFilter(colIdx, stats) {
        const { minVal, maxVal } = stats;
        return `
            <div class="numeric-filter">
                <div class="range-inputs">
                    <input type="number" class="range-input filter-min" placeholder="Min" value="${minVal}" min="${minVal}" max="${maxVal}">
                    <span class="range-separator">to</span>
                    <input type="number" class="range-input filter-max" placeholder="Max" value="${maxVal}" min="${minVal}" max="${maxVal}">
                </div>
                <div class="filter-actions">
                    <button class="btn-apply-filter">Apply Filter</button>
                    <button class="btn-clear-filter">Close</button>
                </div>
            </div>
        `;
    }

    /**
     * Build categorical filter HTML
     */
    function buildCategoricalFilter(colIdx, stats) {
        const { uniqueValues } = stats;
        const checkboxHTML = uniqueValues.map((val, idx) => `
            <div class="checkbox-item">
                <input type="checkbox" id="cat_${colIdx}_${idx}" value="${val}" checked>
                <label for="cat_${colIdx}_${idx}">${val}</label>
            </div>
        `).join('');

        return `
            <div class="categorical-filter">
                <input type="text" class="categorical-search" placeholder="Search values...">
                <div class="categorical-options">
                    ${checkboxHTML}
                </div>
                <div class="filter-actions">
                    <button class="btn-apply-filter">Apply Filter</button>
                    <button class="btn-clear-filter">Close</button>
                </div>
            </div>
        `;
    }

    /**
     * Build text search filter HTML
     */
    function buildTextFilter(colIdx) {
        return `
            <div class="text-filter">
                <div class="text-filter-inputs">
                    <select class="filter-operator">
                        <option value="contains">Contains</option>
                        <option value="starts">Starts with</option>
                        <option value="ends">Ends with</option>
                    </select>
                    <input type="text" class="text-input" placeholder="Enter text...">
                </div>
                <div class="filter-actions">
                    <button class="btn-apply-filter">Apply Filter</button>
                    <button class="btn-clear-filter">Close</button>
                </div>
            </div>
        `;
    }

    /**
     * Apply filter from modal and update chart
     * Filter against shuffled data (the actual data displayed in chart)
     */
    function applyFilterFromPanel(columnName) {
        const columnIdx = currentHeaders.indexOf(columnName);
        const dataType = columnDataTypes[columnName].type;
        let filteredData = shuffledData.slice();  // Start with shuffled data, not full dataset

        if (dataType === 'numeric') {
            const minInput = filterModalContent.querySelector('.filter-min');
            const maxInput = filterModalContent.querySelector('.filter-max');
            const min = parseFloat(minInput.value);
            const max = parseFloat(maxInput.value);
            filteredData = filterByNumericRange(filteredData, columnIdx, min, max);
        } else if (dataType === 'categorical') {
            const checkboxes = filterModalContent.querySelectorAll('input[type="checkbox"]:checked');
            const selectedValues = Array.from(checkboxes).map(cb => cb.value);
            filteredData = filterByCategorical(filteredData, columnIdx, selectedValues);
        } else {
            const operator = filterModalContent.querySelector('.filter-operator').value;
            const searchText = filterModalContent.querySelector('.text-input').value;
            filteredData = filterByText(filteredData, columnIdx, searchText, operator);
        }

        currentFilteredData = filteredData;
        activeFilter = { column: columnName, count: filteredData.length };
        updateChartWithFilteredData(filteredData);
    }

    /**
     * Filter by numeric range
     */
    function filterByNumericRange(data, colIdx, min, max) {
        return data.filter(row => {
            const val = parseFloat(row[colIdx]);
            return !isNaN(val) && val >= min && val <= max;
        });
    }

    /**
     * Filter by categorical values
     */
    function filterByCategorical(data, colIdx, selectedValues) {
        return data.filter(row => selectedValues.includes(row[colIdx]));
    }

    /**
     * Filter by text search
     */
    function filterByText(data, colIdx, searchText, operator) {
        const search = searchText.toLowerCase();
        return data.filter(row => {
            const val = String(row[colIdx]).toLowerCase();
            if (operator === 'contains') return val.includes(search);
            if (operator === 'starts') return val.startsWith(search);
            if (operator === 'ends') return val.endsWith(search);
            return true;
        });
    }

    /**
     * Update chart with filtered data
     * Data is already shuffled, just use it directly (max 100 rows)
     */
    function updateChartWithFilteredData(filteredData) {
        if (!chartInstance || !chartInstance.data || !currentChartConfig) return;

        const varX = currentChartConfig.var_x;
        const varY = currentChartConfig.var_y;

        // Find column indices
        const xIdx = currentHeaders.indexOf(varX);
        const yIdx = currentHeaders.indexOf(varY);

        if (xIdx < 0 || yIdx < 0) return;

        // Use filtered data directly (already shuffled, max 100 rows total)
        const limitedData = filteredData.slice(0, 100);

        // Extract new labels and values
        const newLabels = [];
        const newValues = [];
        limitedData.forEach(row => {
            if (xIdx < row.length && yIdx < row.length) {
                newLabels.push(row[xIdx]);
                try {
                    newValues.push(parseFloat(row[yIdx]));
                } catch {
                    newValues.push(0);
                }
            }
        });

        // Update chart data
        chartInstance.data.labels = newLabels;
        chartInstance.data.datasets[0].data = newValues;
        chartInstance.update();

        // Update filter status (show filtered count out of shuffled data length)
        const totalRows = document.getElementById('totalFilterableRows');
        const filteredRows = document.getElementById('filteredRowCount');
        totalRows.textContent = shuffledData.length;  // Original shuffled data count
        filteredRows.textContent = limitedData.length;  // After filtering
    }

    /**
     * Shuffle array with Fisher-Yates algorithm
     */
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    /**
     * Reset filtered data to original shuffled dataset
     */
    function resetFilteredData() {
        currentFilteredData = shuffledData.slice();
        activeFilter = null;
        updateChartWithFilteredData(currentFilteredData);
    }
});
