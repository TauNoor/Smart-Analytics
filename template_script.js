<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>InsightEngine | Smart Analytics Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600;6..72,700&amp;family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error-container": "#ffdad6",
                        "on-tertiary": "#ffffff",
                        "on-error": "#ffffff",
                        "inverse-surface": "#31302e",
                        "secondary-fixed": "#f7ded0",
                        "error": "#ba1a1a",
                        "surface-container-highest": "#e5e2de",
                        "surface-bright": "#fcf9f5",
                        "on-surface-variant": "#444748",
                        "tertiary-fixed": "#e5deff",
                        "surface-container": "#f0ede9",
                        "tertiary": "#000000",
                        "surface-variant": "#e5e2de",
                        "on-error-container": "#93000a",
                        "primary-container": "#1c1b1b",
                        "on-tertiary-container": "#867fa5",
                        "on-surface": "#1c1c1a",
                        "background": "#fcf9f5",
                        "on-primary": "#ffffff",
                        "secondary": "#6d5b50",
                        "on-primary-fixed-variant": "#474746",
                        "primary-fixed": "#e5e2e1",
                        "surface-tint": "#5f5e5e",
                        "inverse-primary": "#c8c6c5",
                        "on-primary-container": "#858383",
                        "outline-variant": "#c4c7c7",
                        "surface-container-low": "#f6f3ef",
                        "on-secondary-fixed-variant": "#54433a",
                        "primary-fixed-dim": "#c8c6c5",
                        "on-secondary-fixed": "#261911",
                        "tertiary-fixed-dim": "#c9c1eb",
                        "surface": "#fcf9f5",
                        "tertiary-container": "#1c1737",
                        "on-primary-fixed": "#1c1b1b",
                        "surface-container-high": "#ebe8e4",
                        "outline": "#747878",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary-container": "#736156",
                        "surface-dim": "#dcdad6",
                        "inverse-on-surface": "#f3f0ec",
                        "on-secondary": "#ffffff",
                        "secondary-container": "#f7ded0",
                        "on-tertiary-fixed-variant": "#484265",
                        "on-background": "#1c1c1a",
                        "primary": "#000000",
                        "secondary-fixed-dim": "#dac2b5",
                        "on-tertiary-fixed": "#1c1737"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "xl": "64px",
                        "sm": "16px",
                        "xs": "8px",
                        "max_width": "1440px",
                        "base": "4px",
                        "gutter": "32px",
                        "margin": "48px",
                        "md": "24px",
                        "lg": "40px"
                    },
                    "fontFamily": {
                        "headline-sm": ["Newsreader"],
                        "body-md": ["Inter"],
                        "label-caps": ["Inter"],
                        "headline-md": ["Newsreader"],
                        "display-lg": ["Newsreader"],
                        "body-sm": ["Inter"],
                        "data-mono": ["Inter"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "headline-sm": ["24px", {"lineHeight": "1.3", "fontWeight": "400"}],
                        "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
                        "label-caps": ["12px", {"lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "headline-md": ["32px", {"lineHeight": "1.2", "fontWeight": "400"}],
                        "display-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "500"}],
                        "body-sm": ["14px", {"lineHeight": "1.5", "fontWeight": "400"}],
                        "data-mono": ["14px", {"lineHeight": "1", "letterSpacing": "-0.01em", "fontWeight": "500"}],
                        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #fcf9f5;
            color: #1c1c1a;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
        }
        .editorial-border {
            border: 1px solid rgba(28, 28, 26, 0.08);
        }
    </style>
</head>
<body class="font-body-md text-body-md antialiased"><div class="w-full h-8 bg-stone-100 border-b border-zinc-200 flex items-center px-8 fixed top-0 left-0 z-[60]" id="top-announcement-bar">
<span class="font-serif text-xs font-semibold tracking-widest uppercase text-zinc-600">Smart Analytics</span>
</div>
<!-- Sidebar Navigation -->
<aside class="fixed left-0 top-0 h-full flex flex-col py-6 z-50 bg-stone-100 border-r border-zinc-200 w-64 transition-colors duration-150 mt-8">
<div class="px-6 mb-10">
<h1 class="font-serif text-lg font-bold tracking-tighter text-zinc-900">InsightEngine</h1>
<p class="font-serif text-sm leading-relaxed text-zinc-500">Data Intelligence</p>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center px-6 py-3 text-zinc-500 hover:text-zinc-800 hover:bg-stone-200 transition-colors duration-150 font-serif text-sm leading-relaxed" href="#">
<span class="material-symbols-outlined mr-3">dashboard</span>
                Dashboard
            </a>
<a class="flex items-center px-6 py-3 text-zinc-500 hover:text-zinc-800 hover:bg-stone-200 transition-colors duration-150 font-serif text-sm leading-relaxed" href="#">
<span class="material-symbols-outlined mr-3">database</span>
                Data Sources
            </a>
<a class="flex items-center px-6 py-3 text-zinc-900 font-semibold border-r-2 border-zinc-900 bg-stone-200/50 font-serif text-sm leading-relaxed" href="#">
<span class="material-symbols-outlined mr-3">insights</span>
                Analytics
            </a>
<a class="flex items-center px-6 py-3 text-zinc-500 hover:text-zinc-800 hover:bg-stone-200 transition-colors duration-150 font-serif text-sm leading-relaxed" href="#">
<span class="material-symbols-outlined mr-3">psychology</span>
                AI Assistant
            </a>
<a class="flex items-center px-6 py-3 text-zinc-500 hover:text-zinc-800 hover:bg-stone-200 transition-colors duration-150 font-serif text-sm leading-relaxed" href="#">
<span class="material-symbols-outlined mr-3">settings</span>
                Settings
            </a>
</nav>
<div class="px-6 mt-auto pt-6 border-t border-zinc-200 space-y-1">
<button class="w-full mb-6 bg-primary text-on-primary py-2 px-4 rounded font-label-caps text-label-caps tracking-widest uppercase">
                New Analysis
            </button>
<a class="flex items-center py-2 text-zinc-500 hover:text-zinc-800 transition-colors duration-150 font-serif text-sm" href="#">
<span class="material-symbols-outlined mr-3">menu_book</span>
                Documentation
            </a>
<a class="flex items-center py-2 text-zinc-500 hover:text-zinc-800 transition-colors duration-150 font-serif text-sm" href="#">
<span class="material-symbols-outlined mr-3">contact_support</span>
                Support
            </a>
</div>
</aside>
<!-- Top AppBar -->
<header class="flex justify-between items-center h-16 px-8 ml-64 bg-stone-50 border-b border-zinc-200 sticky z-40 top-8">
<div class="flex items-center">
<h2 class="font-serif text-xl font-bold text-zinc-900">Analytics Workspace</h2>
</div>
<div class="flex items-center space-x-6">
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">search</span>
<input class="pl-10 pr-4 py-1.5 bg-zinc-100 border-none rounded text-sm w-64 focus:ring-1 focus:ring-secondary" placeholder="Search parameters..." type="text"/>
</div>
<div class="flex items-center space-x-4 text-zinc-500">
<span class="material-symbols-outlined cursor-pointer hover:text-zinc-900">notifications</span>
<span class="material-symbols-outlined cursor-pointer hover:text-zinc-900">help_outline</span>
</div>
<button class="bg-primary text-on-primary py-2 px-6 rounded text-sm font-medium hover:bg-zinc-800 transition-all">
                Export Report
            </button>
<div class="h-8 w-8 rounded-full overflow-hidden border border-zinc-200 bg-zinc-200">
<img alt="User Profile" data-alt="A professional headshot of a person with a serene expression, set against a minimalist studio background with soft side lighting. The aesthetic is clean and modern, reflecting the refined editorial style of a high-end business publication with a neutral and warm color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3wg0vxzuWZKXvIJU5Y2tumsqlzN3MQuCGi5O8wRODlNKPstsYUlfwwUIWhN1On4YQHVu9i_v1EGgDnlYu7GMr8QWX__oEUUhxeiGVrIgx8XvPriJjphXigAFoDpl8mHoOiv8RCiCs0UIHKso4bojiCI465BguWD1gCMnxQI-Ujry6pGZ7I8jLSNyKbv4n8aAObShdpB2nT6fT2BjNIUpJ4wYsdwSBy51CIGOc5nkqm_Tp2XTqzwEHjx2J4AtiLbeQJy5S6bGqgWE"/>
</div>
</div>
</header>
<!-- Main Content Area -->
<main class="ml-64 p-8 max-w-max_width pt-16">
<div class="flex flex-col gap-lg">
<!-- Section 1: Data Source & Table -->
<section class="flex flex-col gap-md">
<div class="flex justify-between items-end">
<div>
<span class="font-label-caps text-label-caps text-secondary block mb-2 uppercase">Core Input</span>
<h3 class="font-headline-md text-headline-md text-zinc-900">Data Source</h3>
</div>
</div>
<!-- CSV Upload Component -->
<div class="editorial-border bg-surface-container-low p-xl rounded-lg text-center border-dashed border-zinc-300">
<span class="material-symbols-outlined text-4xl text-zinc-400 mb-4">cloud_upload</span>
<p class="font-headline-sm text-headline-sm text-zinc-900 mb-2">Upload your dataset</p>
<p class="font-body-md text-body-md text-zinc-500 mb-6">Drop your CSV or Excel file here to begin your analysis.</p>
<button class="editorial-border bg-white text-zinc-900 py-2 px-8 rounded font-medium hover:bg-zinc-50 transition-colors">
                        Select File
                    </button>
</div>
<!-- Sample Data Table -->
<div class="editorial-border bg-white rounded overflow-hidden">
<div class="px-6 py-4 border-b border-zinc-100 flex justify-between items-center bg-stone-50/50">
<span class="font-label-caps text-label-caps text-zinc-400 uppercase">Sample Dataset Preview</span>
<div class="flex space-x-2">
<button class="p-1 text-zinc-400 hover:text-zinc-900"><span class="material-symbols-outlined text-sm">filter_list</span></button>
<button class="p-1 text-zinc-400 hover:text-zinc-900"><span class="material-symbols-outlined text-sm">download</span></button>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left font-body-sm text-body-sm">
<thead>
<tr class="bg-zinc-50 border-b border-zinc-100">
<th class="px-6 py-3 font-semibold text-zinc-900">Date</th>
<th class="px-6 py-3 font-semibold text-zinc-900">Variable X</th>
<th class="px-6 py-3 font-semibold text-zinc-900">Variable Y</th>
<th class="px-6 py-3 font-semibold text-zinc-900">Category</th>
<th class="px-6 py-3 font-semibold text-zinc-900 text-right">Value</th>
</tr>
</thead>
<tbody class="divide-y divide-zinc-50">
<tr>
<td class="px-6 py-4 font-data-mono text-data-mono text-zinc-500">2023-10-01</td>
<td class="px-6 py-4 text-zinc-900">42.5</td>
<td class="px-6 py-4 text-zinc-900">128.4</td>
<td class="px-6 py-4">
<span class="px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">Growth</span>
</td>
<td class="px-6 py-4 text-right font-data-mono text-data-mono text-zinc-900">$1,240.00</td>
</tr>
<tr>
<td class="px-6 py-4 font-data-mono text-data-mono text-zinc-500">2023-10-02</td>
<td class="px-6 py-4 text-zinc-900">38.2</td>
<td class="px-6 py-4 text-zinc-900">114.9</td>
<td class="px-6 py-4">
<span class="px-2 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold uppercase tracking-wider">Stable</span>
</td>
<td class="px-6 py-4 text-right font-data-mono text-data-mono text-zinc-900">$980.50</td>
</tr>
<tr>
<td class="px-6 py-4 font-data-mono text-data-mono text-zinc-500">2023-10-03</td>
<td class="px-6 py-4 text-zinc-900">55.1</td>
<td class="px-6 py-4 text-zinc-900">162.3</td>
<td class="px-6 py-4">
<span class="px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">Growth</span>
</td>
<td class="px-6 py-4 text-right font-data-mono text-data-mono text-zinc-900">$1,850.25</td>
</tr>
<tr>
<td class="px-6 py-4 font-data-mono text-data-mono text-zinc-500">2023-10-04</td>
<td class="px-6 py-4 text-zinc-900">21.8</td>
<td class="px-6 py-4 text-zinc-900">88.2</td>
<td class="px-6 py-4">
<span class="px-2 py-1 rounded-full bg-error-container text-on-error-container text-[10px] font-bold uppercase tracking-wider">At Risk</span>
</td>
<td class="px-6 py-4 text-right font-data-mono text-data-mono text-zinc-900">$450.00</td>
</tr>
</tbody>
</table>
</div>
</div>
</section>
<!-- Section 2: AI Insights Prompt -->
<section class="flex flex-col gap-md">
<div>
<span class="font-label-caps text-label-caps text-secondary block mb-2 uppercase">Semantic Layer</span>
<h3 class="font-headline-md text-headline-md text-zinc-900">AI Intelligence</h3>
</div>
<div class="bg-primary-container p-lg rounded-xl flex flex-col gap-sm relative overflow-hidden">
<div class="absolute top-0 right-0 p-8 opacity-10">
<span class="material-symbols-outlined text-[120px] text-white">psychology</span>
</div>
<label class="font-label-caps text-label-caps text-zinc-400 uppercase tracking-widest">Ask a question about your data...</label>
<div class="relative z-10">
<textarea class="w-full bg-transparent border-none text-white font-headline-sm text-headline-sm p-0 focus:ring-0 placeholder:text-zinc-600 resize-none" placeholder="Does Variable X correlate with Value over time?" rows="3"></textarea>
</div>
<div class="flex justify-between items-center mt-4 z-10">
<div class="flex gap-xs text-zinc-400">
<span class="material-symbols-outlined cursor-pointer hover:text-white">auto_awesome</span>
<span class="material-symbols-outlined cursor-pointer hover:text-white">mic</span>
<span class="material-symbols-outlined cursor-pointer hover:text-white">attach_file</span>
</div>
<button class="bg-white text-zinc-900 py-2.5 px-8 rounded font-semibold text-sm hover:bg-zinc-100 transition-all flex items-center gap-2">
<span>Generate Insight</span>
<span class="material-symbols-outlined text-sm">bolt</span>
</button>
</div>
</div><div class="flex flex-wrap gap-sm mt-4">
<button class="px-4 py-2 rounded-full border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-high transition-colors font-headline-sm text-sm italic">
        "Show me a distribution of Variable Y"
    </button>
<button class="px-4 py-2 rounded-full border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-high transition-colors font-headline-sm text-sm italic">
        "What is the average value by category?"
    </button>
<button class="px-4 py-2 rounded-full border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-high transition-colors font-headline-sm text-sm italic">
        "Is there a correlation between Category and Growth?"
    </button>
</div>
</section>
<!-- Section 3: Visualization -->
<section class="flex flex-col gap-md">
<div>
<span class="font-label-caps text-label-caps text-secondary block mb-2 uppercase">Visual Inference</span>
<h3 class="font-headline-md text-headline-md text-zinc-900">Variables Correlation Analysis</h3>
</div>
<div class="editorial-border bg-white p-lg rounded overflow-hidden">
<div class="flex justify-between items-start mb-8">
<div>
<p class="font-body-lg text-body-lg text-zinc-900 mb-1">Scatterplot: Variable X vs Variable Y</p>
<p class="font-body-sm text-body-sm text-zinc-500">Distribution analysis showing strong linear correlation (r=0.84)</p>
</div>
<div class="flex items-center gap-4">
<div class="flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-secondary"></span>
<span class="text-xs font-medium text-zinc-500 uppercase tracking-tighter">Growth</span>
</div>
<div class="flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-on-tertiary-container"></span>
<span class="text-xs font-medium text-zinc-500 uppercase tracking-tighter">Stable</span>
</div>
</div>
</div>
<!-- High Fidelity Visualization Mock -->
<div class="aspect-[21/9] w-full bg-stone-50/50 rounded flex items-center justify-center relative overflow-hidden p-8">
<!-- Simulated Chart Grid -->
<div class="absolute inset-0 p-8 grid grid-cols-6 grid-rows-4">
<div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-zinc-200/40"></div>
<div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-zinc-200/40"></div>
<div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-r border-zinc-200/40"></div><div class="border-b border-zinc-200/40"></div>
<div class="border-r border-zinc-200/40"></div><div class="border-r border-zinc-200/40"></div><div class="border-r border-zinc-200/40"></div><div class="border-r border-zinc-200/40"></div><div class="border-r border-zinc-200/40"></div><div></div>
</div>
<!-- Axis Labels -->
<div class="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Variable X (Intensity)</div>
<div class="absolute left-2 top-1/2 -rotate-90 -translate-y-1/2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Variable Y (Resilience)</div>
<!-- Scatter Points Mockup -->
<div class="relative w-full h-full">
<!-- Trend Line -->
<svg class="absolute inset-0 w-full h-full" overflow="visible">
<line class="text-zinc-200" stroke="currentColor" stroke-dasharray="4 4" stroke-width="1" x1="10%" x2="90%" y1="90%" y2="10%"></line>
</svg>
<!-- Data Dots -->
<div class="absolute bottom-[15%] left-[12%] w-3 h-3 bg-secondary rounded-full opacity-80 blur-[1px]"></div>
<div class="absolute bottom-[25%] left-[20%] w-2 h-2 bg-secondary rounded-full opacity-80"></div>
<div class="absolute bottom-[30%] left-[28%] w-4 h-4 bg-secondary rounded-full opacity-60"></div>
<div class="absolute bottom-[45%] left-[35%] w-3 h-3 bg-on-tertiary-container rounded-full opacity-80"></div>
<div class="absolute bottom-[52%] left-[45%] w-2 h-2 bg-on-tertiary-container rounded-full opacity-80"></div>
<div class="absolute bottom-[60%] left-[55%] w-5 h-5 bg-secondary rounded-full opacity-40 blur-[2px]"></div>
<div class="absolute bottom-[75%] left-[65%] w-3 h-3 bg-secondary rounded-full opacity-80"></div>
<div class="absolute bottom-[82%] left-[80%] w-2 h-2 bg-on-tertiary-container rounded-full opacity-80"></div>
<div class="absolute bottom-[20%] left-[70%] w-3 h-3 bg-on-tertiary-container rounded-full opacity-40"></div>
</div>
</div>
</div>
</section>
</div>
</main>
</body></html>