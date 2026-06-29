from flask import Flask, render_template, request, jsonify
import csv
import os
import json
from openai import OpenAI
from werkzeug.utils import secure_filename

# Initialize Flask application
app = Flask(__name__)
# Set the directory where uploaded CSV files will be temporarily stored
app.config['UPLOAD_FOLDER'] = 'uploads'
# Limit maximum file upload size to 16MB for security and performance
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create the uploads folder if it doesn't exist yet
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Define which file extensions are allowed to be uploaded
ALLOWED_EXTENSIONS = {'csv'}

# Helper function to validate file types based on extension
def allowed_file(filename):
    """Check if the uploaded file has an allowed extension"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Route for serving the main dashboard page
@app.route('/')
def index():
    """Render and serve the main HTML dashboard"""
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    """
    Handle CSV file uploads from the frontend.
    Receives file, validates it, parses CSV content, and returns headers and data.
    """
    try:
        # Check if the 'file' field is present in the request
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file part'}), 400
        
        # Get the uploaded file object
        file = request.files['file']
        
        # Verify that a file was actually selected (not just an empty form submission)
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No selected file'}), 400
        
        # Validate that the file has an allowed extension (CSV only)
        if not allowed_file(file.filename):
            return jsonify({'success': False, 'error': 'Only CSV files are allowed'}), 400
        
        # Sanitize the filename to prevent security issues like path traversal attacks
        filename = secure_filename(file.filename)
        # Create the full file path combining folder and filename
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        # Save the uploaded file to the server temporarily
        file.save(filepath)
        
        # Initialize containers for CSV headers and data rows
        data = []
        headers = []
        
        # Read and parse the CSV file
        try:
            with open(filepath, 'r', encoding='utf-8') as csvfile:
                reader = csv.reader(csvfile)
                # Iterate through each row in the CSV
                for row_idx, row in enumerate(reader):
                    if row_idx == 0:
                        # First row contains column headers
                        headers = row
                    else:
                        # Subsequent rows contain the actual data
                        data.append(row)
        except Exception as e:
            # Return error if CSV parsing fails
            return jsonify({'success': False, 'error': f'Error reading CSV: {str(e)}'}), 400
        
        # Delete the temporary file from server to save storage space
        os.remove(filepath)
        
        # Return success response with headers, data, and row count
        return jsonify({
            'success': True,
            'headers': headers,
            'data': data,
            'total_rows': len(data)
        })
    
    except Exception as e:
        # Catch any unexpected server errors
        return jsonify({'success': False, 'error': f'Server error: {str(e)}'}), 500


@app.route('/api/visualize', methods=['POST'])
def visualize():
    """
    Main API endpoint for generating data visualizations.
    Accepts user query, CSV data, and OpenAI API key to generate chart configurations.
    """
    try:
        # Parse JSON request body containing user query and data
        request_data = request.get_json()
        
        if not request_data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400
        
        # Extract parameters from request
        query = request_data.get('query', '').strip()
        headers = request_data.get('headers', [])
        data = request_data.get('data', [])
        api_key = request_data.get('api_key', '').strip()
        
        # Validate that all required fields are present
        if not query:
            return jsonify({'success': False, 'error': 'Query is required'}), 400
        
        if not api_key:
            return jsonify({'success': False, 'error': 'API key is required'}), 400
        
        if not headers or not data:
            return jsonify({'success': False, 'error': 'No data available'}), 400
        
        # Send user query to OpenAI to parse visualization requirements (chart type, axes)
        parsed_query = parse_visualization_query(query, headers, api_key)
        
        # Check if LLM successfully parsed the visualization request
        if not parsed_query['success']:
            return jsonify({'success': False, 'error': parsed_query['error']}), 400
        
        # Extract parsed visualization parameters from LLM response
        chart_type = parsed_query['chart_type']
        var_x = parsed_query['var_x']
        var_y = parsed_query['var_y']
        
        # Verify that the requested X-axis column exists in the CSV headers
        if var_x not in headers:
            return jsonify({'success': False, 'error': f'Column "{var_x}" not found in data'}), 400
        
        # Verify that the requested Y-axis column exists in the CSV headers
        if var_y not in headers:
            return jsonify({'success': False, 'error': f'Column "{var_y}" not found in data'}), 400
        
        # Extract and format CSV data into Chart.js compatible configuration
        # Returns both chart configuration and the shuffled data used for chart display
        chart_data, shuffled_data = generate_chart_data(data, headers, chart_type, var_x, var_y)
        
        # Return successful response with chart configuration and shuffled data for frontend filtering
        return jsonify({
            'success': True,
            'chart_data': chart_data,
            'chart_type': chart_type,
            'shuffled_data': shuffled_data
        })
    
    except Exception as e:
        # Catch any unexpected server errors during visualization generation
        return jsonify({'success': False, 'error': f'Server error: {str(e)}'}), 500


@app.route('/api/suggest-questions', methods=['POST'])
def suggest_questions():
    """
    API endpoint for generating AI-powered question suggestions.
    Uses OpenAI to create 3 relevant data exploration questions based on dataset structure.
    """
    try:
        # Parse JSON request body
        request_data = request.get_json()
        
        if not request_data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400
        
        # Extract request parameters: column names, sample rows, and API key
        headers = request_data.get('headers', [])
        sample_data = request_data.get('sample_data', [])
        api_key = request_data.get('api_key', '').strip()
        
        # Validate that OpenAI API key is provided
        if not api_key:
            return jsonify({'success': False, 'error': 'API key is required'}), 400
        
        # Validate that dataset has column headers
        if not headers:
            return jsonify({'success': False, 'error': 'No headers provided'}), 400
        
        # Call LLM to generate 3 contextual questions based on the dataset
        questions = generate_suggested_questions(headers, sample_data, api_key)
        
        # Verify that LLM successfully generated at least 3 questions
        if not questions or len(questions) < 3:
            return jsonify({'success': False, 'error': 'Could not generate questions'}), 400
        
        # Return the first 3 questions as suggestions
        return jsonify({
            'success': True,
            'questions': questions[:3]
        })
    
    except Exception as e:
        # Catch any unexpected server errors during question generation
        return jsonify({'success': False, 'error': f'Server error: {str(e)}'}), 500


def parse_visualization_query(query, headers, api_key):
    """
    Use OpenAI GPT-3.5-turbo to intelligently parse user's natural language query.
    Extracts chart type and column selections needed for visualization.
    
    Args:
        query: Natural language question from user (e.g., "Create a bar chart of sales vs country")
        headers: List of available CSV column names
        api_key: OpenAI API key for authentication
    
    Returns:
        Dictionary with parsed visualization parameters or error message
    """
    try:
        # Convert column list to comma-separated string for the LLM prompt
        headers_str = ', '.join(headers)
        
        # Create a system prompt that instructs GPT how to parse the user's request
        system_prompt = f"""You are a data visualization expert. Parse the user's request for a data visualization.
        
Available columns: {headers_str}

Respond with a JSON object containing:
- "is_valid_request": boolean - true if this is a valid visualization request
- "chart_type": string - type of chart (bar, line, scatter, pie, doughnut)
- "var_x": string - the column name for the X variable
- "var_y": string - the column name for the Y variable
- "error": string - explanation if not valid

Only respond with valid JSON, no other text."""

        # Initialize OpenAI client with the provided API key
        client = OpenAI(api_key=api_key)
        # Send request to GPT-3.5-turbo with low temperature for consistent parsing
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": query}
            ],
            temperature=0.3,  # Lower temperature = more deterministic responses
            max_tokens=200  # Limit response length to keep API costs down
        )
        
        # Extract the text content from the LLM response
        response_text = response.choices[0].message.content.strip()
        
        # Parse the JSON response from the LLM
        parsed = json.loads(response_text)
        
        # Check if the LLM validated the request as a valid visualization request
        if not parsed.get('is_valid_request', False):
            # Return error message from LLM or default error message
            return {
                'success': False,
                'error': parsed.get('error', 'Invalid visualization request. Please request a specific chart type like bar, line, scatter, or pie chart.')
            }
        
        # Return successfully parsed visualization parameters
        return {
            'success': True,
            'chart_type': parsed.get('chart_type', 'bar'),
            'var_x': parsed.get('var_x', ''),
            'var_y': parsed.get('var_y', '')
        }
    
    except json.JSONDecodeError:
        # Handle case where LLM response is not valid JSON
        return {
            'success': False,
            'error': 'Failed to parse API response. Please try again.'
        }
    except Exception as e:
        # Catch any other errors during LLM communication or parsing
        return {
            'success': False,
            'error': f'Error processing query: {str(e)}'
        }


def generate_chart_data(data, headers, chart_type, var_x, var_y):
    """
    Transform raw CSV data into Chart.js compatible configuration object.
    Handles different chart types (bar, line, scatter, pie, doughnut) with appropriate formatting.
    
    Args:
        data: List of rows from CSV file
        headers: List of column names
        chart_type: Type of chart to generate (bar, line, scatter, pie, doughnut)
        var_x: Column name for X-axis variable
        var_y: Column name for Y-axis variable
    
    Returns:
        Tuple of (chart_config, shuffled_data_limited) where shuffled_data_limited is the first 100 rows
        after shuffling, used for filter type detection on frontend
    """
    import random
    try:
        # Find the index position of the X variable column
        x_idx = headers.index(var_x)
        y_idx = headers.index(var_y)

        # Shuffle the data randomly
        data_shuffled = data[:]
        random.shuffle(data_shuffled)

        # Limit to first 100 rows after shuffling
        limited_data = data_shuffled[:100]

        # Extract labels and values from the limited, shuffled data
        labels = []
        values = []
        for row in limited_data:
            if x_idx < len(row) and y_idx < len(row):
                labels.append(row[x_idx])
                try:
                    values.append(float(row[y_idx]))
                except ValueError:
                    values.append(0)

        # Generate chart configuration based on chart type
        if chart_type.lower() in ['pie', 'doughnut']:
            chart_config = {
                'type': chart_type.lower(),
                'title': f'{chart_type.capitalize()} Chart: {var_y} by {var_x}',
                'var_x': var_x,
                'var_y': var_y,
                'data': {
                    'labels': labels,
                    'datasets': [{
                        'data': values,
                        'backgroundColor': generate_colors(len(labels))
                    }]
                }
            }
        else:
            chart_config = {
                'type': chart_type.lower(),
                'title': f'{chart_type.capitalize()} Chart: {var_y} vs {var_x}',
                'var_x': var_x,
                'var_y': var_y,
                'data': {
                    'labels': labels,
                    'datasets': [{
                        'label': var_y,
                        'data': values,
                        'borderColor': 'rgb(102, 126, 234)',
                        'backgroundColor': 'rgba(102, 126, 234, 0.1)',
                        'tension': 0.1,
                        'borderWidth': 2
                    }]
                }
            }

        # Return both chart config and the shuffled data (for frontend filter type detection)
        return chart_config, limited_data

    except Exception as e:
        raise Exception(f'Error generating chart data: {str(e)}')


def generate_colors(count):
    """
    Generate an array of distinct, visually appealing colors for pie/doughnut chart slices.
    Cycles through predefined colors if there are more slices than colors available.
    
    Args:
        count: Number of colors needed (typically number of data points)
    
    Returns:
        List of RGBA color strings
    """
    # Predefined palette of distinct colors with 70% opacity (0.7 alpha channel)
    colors = [
        'rgba(255, 99, 132, 0.7)',      # Red
        'rgba(54, 162, 235, 0.7)',      # Blue
        'rgba(255, 206, 86, 0.7)',      # Yellow
        'rgba(75, 192, 192, 0.7)',      # Teal
        'rgba(153, 102, 255, 0.7)',     # Purple
        'rgba(255, 159, 64, 0.7)',      # Orange
        'rgba(102, 126, 234, 0.7)',     # Indigo
        'rgba(118, 75, 162, 0.7)',      # Deep Purple
        'rgba(237, 100, 166, 0.7)',     # Pink
        'rgba(255, 167, 38, 0.7)',      # Deep Orange
    ]
    
    # Build result array by cycling through color palette
    result = []
    for i in range(count):
        # Use modulo operator to cycle through colors if count exceeds palette size
        result.append(colors[i % len(colors)])
    
    return result


def generate_suggested_questions(headers, sample_data, api_key):
    """
    Use OpenAI GPT-3.5-turbo to intelligently generate 3 data exploration questions.
    Questions are tailored to the actual dataset structure and content.
    
    Args:
        headers: List of column names from the CSV
        sample_data: First few rows of data for context
        api_key: OpenAI API key for authentication
    
    Returns:
        List of 3 question strings or empty list on failure
    """
    try:
        # Format sample data rows as readable strings for the LLM prompt
        data_preview = []
        # Use only first 3 rows to keep prompt concise and token usage low
        for row in sample_data[:3]:
            # Convert each cell to string and join with commas
            data_preview.append(', '.join(str(cell) for cell in row))
        
        # Join preview rows with newlines for readability in the prompt
        data_preview_str = '\n'.join(data_preview) if data_preview else 'No data available'
        # Convert column names to comma-separated string
        headers_str = ', '.join(headers)
        
        # Create a system prompt instructing the LLM to generate practical data questions
        system_prompt = f"""You are a data analysis expert. Based on the provided dataset columns and sample data, generate 3 specific and actionable questions that a user might want to ask to explore or visualize this data.

Available columns: {headers_str}

Sample data (first few rows):
{data_preview_str}

Guidelines:
- Generate practical questions that would lead to meaningful visualizations
- Reference actual column names from the available data
- Make questions specific about what to explore or compare
- Questions should be suitable for creating charts/visualizations

Respond with a JSON object containing:
- "questions": array of exactly 3 questions (strings)

Only respond with valid JSON, no other text."""

        # Initialize OpenAI client with provided API key
        client = OpenAI(api_key=api_key)
        # Request GPT to generate questions (higher temperature for more varied suggestions)
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Generate 3 relevant data exploration questions based on this dataset."}
            ],
            temperature=0.7,  # Higher temp for more creative question generation
            max_tokens=300  # Allow moderate length for detailed questions
        )
        
        # Extract the text content from LLM response
        response_text = response.choices[0].message.content.strip()
        
        # Parse the JSON response containing the questions array
        parsed = json.loads(response_text)
        
        # Extract questions list from parsed JSON
        questions = parsed.get('questions', [])
        
        # Validate that we received at least 3 questions
        if questions and len(questions) >= 3:
            # Return first 3 questions (may have extras)
            return questions[:3]
        else:
            # Return empty list if insufficient questions generated
            return []
    
    except json.JSONDecodeError:
        # Handle case where LLM response is not valid JSON
        return []
    except Exception as e:
        # Log error and return empty list (non-critical failure)
        print(f'Error generating questions: {str(e)}')
        return []

# Entry point for running the Flask application
if __name__ == '__main__':
    # Start Flask development server with debug mode enabled for hot reloading
    app.run(debug=True)
