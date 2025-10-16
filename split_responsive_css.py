#!/usr/bin/env python3
"""
Script to split brote-responsive.css into component files based on media queries
"""

import re
import os

def split_responsive_css(input_file, output_dir):
    """Split responsive CSS file into components based on media queries"""
    
    # Read the entire file
    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Create output directory if it doesn't exist
    os.makedirs(output_dir, exist_ok=True)
    
    # Split by media query blocks
    media_blocks = []
    current_pos = 0
    
    # Find all @media blocks
    pattern = r'(@media[^{]+\{)'
    matches = list(re.finditer(pattern, content))
    
    for i, match in enumerate(matches):
        start = match.start()
        
        # Find the closing brace for this media query
        brace_count = 0
        pos = match.end()
        in_media = True
        
        while pos < len(content) and in_media:
            if content[pos] == '{':
                brace_count += 1
            elif content[pos] == '}':
                if brace_count == 0:
                    in_media = False
                else:
                    brace_count -= 1
            pos += 1
        
        block_content = content[start:pos]
        media_blocks.append(block_content)
    
    # Group by breakpoint
    breakpoint_groups = {
        '992-1199': [],
        '768-991': [],
        'max-767': [],
        '1200-1399': [],
        '1200-1499': [],
        '1200-1545': [],
        '1400-1600': [],
        '1400-1835': [],
        '1400-1918': [],
        '1500-1835': [],
        'other': []
    }
    
    for block in media_blocks:
        if 'min-width: 992px' in block and 'max-width: 1199px' in block:
            breakpoint_groups['992-1199'].append(block)
        elif 'min-width: 768px' in block and 'max-width: 991px' in block:
            breakpoint_groups['768-991'].append(block)
        elif 'max-width: 767px' in block:
            breakpoint_groups['max-767'].append(block)
        elif 'min-width: 1200px' in block and 'max-width: 1399px' in block:
            breakpoint_groups['1200-1399'].append(block)
        elif 'min-width: 1200px' in block and 'max-width: 1499px' in block:
            breakpoint_groups['1200-1499'].append(block)
        elif 'min-width: 1200px' in block and 'max-width: 1545px' in block:
            breakpoint_groups['1200-1545'].append(block)
        elif 'min-width: 1400px' in block and 'max-width: 1600px' in block:
            breakpoint_groups['1400-1600'].append(block)
        elif 'min-width: 1400px' in block and 'max-width: 1835px' in block:
            breakpoint_groups['1400-1835'].append(block)
        elif 'min-width: 1400px' in block and 'max-width: 1918px' in block:
            breakpoint_groups['1400-1918'].append(block)
        elif 'min-width: 1500px' in block and 'max-width: 1835px' in block:
            breakpoint_groups['1500-1835'].append(block)
        else:
            breakpoint_groups['other'].append(block)
    
    # Write files for each breakpoint
    for breakpoint, blocks in breakpoint_groups.items():
        if blocks:
            filename = f"responsive-{breakpoint}.css"
            output_path = os.path.join(output_dir, filename)
            
            header = f"/*--------------------------------------------------------------\n# Responsive Styles - {breakpoint}\n--------------------------------------------------------------*/\n\n"
            full_content = header + '\n\n'.join(blocks)
            
            with open(output_path, 'w', encoding='utf-8') as f:
                f.write(full_content)
            
            print(f"Created: {filename} ({len(blocks)} media blocks, {len(full_content.splitlines())} lines)")

if __name__ == '__main__':
    split_responsive_css('assets/css/brote-responsive.css', 'assets/css/components')
    print("\nDone! Responsive CSS file has been split into components.")

