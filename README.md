# Smart Analytics | InsightEngine

A fullstack Flask dashboard that lets users upload CSV files, preview data, and generate AI-driven visualizations using OpenAI.

## Features

- **Drag & Drop Upload**: Upload CSV files by dragging and dropping or clicking to select
- **File Validation**: Supports only CSV files with a 5MB client-side file size limit and a 16MB Flask upload limit
- **Interactive Data Table**: Displays CSV data in a clean, sortable table with lazy-loading support
- **AI Visualization**: Generate charts from natural language prompts using OpenAI
- **OpenAI API Key Support**: Save your API key securely in the browser for visualization and question suggestions
- **Suggested Questions**: Automatically generates relevant exploration prompts based on your dataset
- **Filter Panels**: Column-level filter panels with search and modal controls for filtering data by numeric, categorical, and text rules
- **Responsive Layout**: Designed for desktop and tablet devices with a modern analytics dashboard UI
- **Error Handling**: Clear feedback for upload, parsing, and visualization issues

## Project Structure

```
Smart Analytics/
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── README.md              # Project documentation
├── sample_data.csv        # Example dataset for testing
├── templates/
│   └── index.html         # Main HTML dashboard
├── static/
│   ├── style.css          # CSS styling
│   └── script.js          # Frontend JavaScript logic
└── uploads/               # Temporary upload folder (auto-created)
```

## Installation

1. **Open the project directory**:
   ```bash
   cd "Smart Analytics"
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## Usage

1. **Start the Flask development server**:
   ```bash
   python app.py
   ```

2. **Open your browser** and go to:
   ```
   http://localhost:5000
   ```

3. **Upload a CSV file**:
   - Drag and drop a CSV file into the upload area, or
   - Click `Select File` to choose a CSV from your computer

4. **Save your OpenAI API key**:
   - Paste your key into the API key field and save it
   - The app stores it locally so you can generate visualizations and suggestions

5. **Ask a question**:
   - Enter a natural language prompt like `Show me a bar chart of Sales by Product`
   - Click `Generate Visualization`

6. **Use filters**:
   - Scroll to the filter panels below the visualization
   - Search for columns and open each filter modal to adjust values

## Technical Details

### Backend (Flask)
- **File Upload**: Secure CSV uploads with extension validation and temporary server storage
- **CSV Parsing**: Uses Python `csv` to parse uploaded files and return structured JSON
- **AI Integration**: Uses OpenAI to parse visualization queries and generate chart parameters
- **Question Suggestions**: Generates dataset-specific question prompts via OpenAI
- **Endpoints**:
  - `/upload` for CSV upload and parsing
  - `/api/visualize` for chart generation
  - `/api/suggest-questions` for AI-driven prompt suggestions

### Frontend (HTML/CSS/JavaScript)
- **Modern Dashboard UI**: Styled interface with sidebar, app bar, and content sections
- **CSV Preview**: Dynamic table rendering with lazy loading and sortable headers
- **Chart Rendering**: Uses Chart.js via CDN for responsive visualization
- **Filter Panels**: Interactive column filters with search and modal controls
- **Suggested Questions**: Displays AI-generated prompts to help guide analysis

## Supported CSV Format

The application supports standard CSV files with:
- Comma-separated values
- First row treated as headers
- UTF-8 encoding
- Any number of columns and rows (within browser and memory limits)

## Limitations

- Client-side CSV file limit: 5MB
- Server-side upload limit: 16MB (configured in `app.py`)
- Large datasets may be limited by browser performance
- OpenAI API usage requires a valid API key

## Future Enhancements

- Export charts and filtered results to CSV/Excel
- Add persistent user sessions for saved datasets
- Improve chart type selection and customization options
- Add advanced analytics and summary statistics
- Support multiple dataset uploads

## Requirements

- Python 3.6+
- Flask 2.3.2
- Werkzeug 2.3.6
- OpenAI Python client
- Modern browser with JavaScript enabled

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify the port in `app.py`:
```python
app.run(debug=True, port=5001)
```

### File Upload Issues
- Ensure the file is a valid CSV
- Confirm the file size is under 5MB
- Verify `uploads/` is writable

### Visualization Issues
- Make sure an OpenAI API key is saved
- Check browser console for JavaScript errors
- Ensure the backend server is running

## License

This project is open source and available for educational and commercial use.
