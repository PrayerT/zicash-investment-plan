#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import os

def translate_section(section_name, zh_content):
    """
    Generate English translations for different sections
    """
    translations = {
        "marketing": {
            "title": "Marketing & Sales Strategy",
            "subtitle": "Based on Mexican local market characteristics, develop multi-channel, localized marketing strategies to achieve rapid market penetration and user growth",
            # Add more translations as needed
        },
        "operation": {
            "title": "Operation Plan",
            "subtitle": "Comprehensive operational strategy covering team building, technology development, market expansion and risk management",
            # Add more translations as needed
        },
        "team": {
            "title": "Team Introduction",
            "subtitle": "Professional team with rich experience in technology development and business operations",
            # Add more translations as needed
        },
        "financial": {
            "title": "Financial Projection",
            "subtitle": "Detailed 4-year financial forecast and investment return analysis",
            # Add more translations as needed
        },
        "risk": {
            "title": "Risk Analysis",
            "subtitle": "Comprehensive risk assessment and mitigation strategies",
            # Add more translations as needed
        },
        "appendix": {
            "title": "Appendix",
            "subtitle": "Supporting documents and detailed data",
            # Add more translations as needed
        }
    }
    
    if section_name in translations:
        return translations[section_name]
    else:
        # Return a basic structure for unknown sections
        return {
            "title": f"{section_name.title()}",
            "subtitle": f"{section_name.title()} section content"
        }

def main():
    # Read Chinese file
    with open('src/i18n/locales/zh-CN.json', 'r', encoding='utf-8') as f:
        zh_data = json.load(f)
    
    # Read current English file
    with open('src/i18n/locales/en-US.json', 'r', encoding='utf-8') as f:
        en_data = json.load(f)
    
    # Find missing sections
    missing_sections = set(zh_data.keys()) - set(en_data.keys())
    
    print(f"Missing sections in English: {missing_sections}")
    
    # Generate basic structure for missing sections
    for section in missing_sections:
        if section in zh_data:
            en_data[section] = translate_section(section, zh_data[section])
            print(f"Added basic structure for: {section}")
    
    # Write updated English file
    with open('src/i18n/locales/en-US-updated.json', 'w', encoding='utf-8') as f:
        json.dump(en_data, f, ensure_ascii=False, indent=2)
    
    print("Generated updated English translation file: en-US-updated.json")

if __name__ == "__main__":
    main()
