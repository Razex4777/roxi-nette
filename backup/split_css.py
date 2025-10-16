#!/usr/bin/env python3
"""
Script to split brote.css into component files based on section comments
"""

import re
import os

def split_css_file(input_file, output_dir):
    """Split CSS file into components based on section headers"""
    
    # Read the entire file
    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Pattern to match section headers like /*--------------------------------------------------------------
    # # Section Name
    # --------------------------------------------------------------*/
    section_pattern = r'/\*-{60,}\n#\s*([^\n]+)\n-{60,}\*/'
    
    # Split content by sections
    sections = re.split(section_pattern, content)
    
    # Create output directory if it doesn't exist
    os.makedirs(output_dir, exist_ok=True)
    
    # Track already created files
    existing_files = {
        'variables.css', 'cursor.css', 'buttons.css', 'section-title.css',
        'bootstrap-select.css', 'preloader.css', 'scroll-to-top.css',
        'header.css', 'main-menu.css', 'mobile-nav.css', 'sliders.css'
    }
    
    # Process sections
    current_section = None
    section_content = []
    
    for i, part in enumerate(sections):
        if i == 0:
            # First part before any section header (skip if already handled)
            continue
        elif i % 2 == 1:
            # This is a section header
            current_section = part.strip()
        else:
            # This is section content
            if current_section:
                # Create filename from section name
                filename = current_section.lower()
                filename = re.sub(r'[^\w\s-]', '', filename)
                filename = re.sub(r'[-\s]+', '-', filename)
                filename = f"{filename}.css"
                
                # Skip if already created
                if filename in existing_files:
                    continue
                
                # Prepare content with header
                full_content = f"/*--------------------------------------------------------------\n# {current_section}\n--------------------------------------------------------------*/\n{part}"
                
                # Write to file
                output_path = os.path.join(output_dir, filename)
                with open(output_path, 'w', encoding='utf-8') as f:
                    f.write(full_content)
                
                print(f"Created: {filename} ({len(full_content.splitlines())} lines)")
                existing_files.add(filename)

if __name__ == '__main__':
    split_css_file('assets/css/brote.css', 'assets/css/components')
    print("\nDone! CSS file has been split into components.")

