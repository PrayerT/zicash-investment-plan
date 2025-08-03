#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import hashlib
import random
import time
import requests
import os

# 百度翻译API配置
APP_ID = "YOUR_BAIDU_APP_ID"
SECRET_KEY = "YOUR_BAIDU_SECRET_KEY"
BAIDU_TRANSLATE_URL = "https://fanyi-api.baidu.com/api/trans/vip/translate"

def baidu_translate(text, from_lang='zh', to_lang='en'):
    """
    使用百度翻译API翻译文本
    """
    if not text or not text.strip():
        return text
    
    # 生成随机数
    salt = str(random.randint(32768, 65536))
    
    # 生成签名
    sign_str = APP_ID + text + salt + SECRET_KEY
    sign = hashlib.md5(sign_str.encode('utf-8')).hexdigest()
    
    # 构建请求参数
    params = {
        'q': text,
        'from': from_lang,
        'to': to_lang,
        'appid': APP_ID,
        'salt': salt,
        'sign': sign
    }
    
    try:
        response = requests.get(BAIDU_TRANSLATE_URL, params=params)
        result = response.json()
        
        if 'trans_result' in result:
            return result['trans_result'][0]['dst']
        else:
            print(f"翻译错误: {result}")
            return text
    except Exception as e:
        print(f"翻译异常: {e}")
        return text

def translate_dict(data, path=""):
    """
    递归翻译字典中的所有字符串值
    """
    if isinstance(data, dict):
        result = {}
        for key, value in data.items():
            current_path = f"{path}.{key}" if path else key
            print(f"翻译路径: {current_path}")
            
            if isinstance(value, str):
                # 翻译字符串
                translated = baidu_translate(value)
                result[key] = translated
                print(f"  原文: {value}")
                print(f"  译文: {translated}")
                time.sleep(0.1)  # 避免API调用过快
            elif isinstance(value, (dict, list)):
                # 递归处理嵌套结构
                result[key] = translate_dict(value, current_path)
            else:
                # 保持其他类型不变
                result[key] = value
        return result
    elif isinstance(data, list):
        result = []
        for i, item in enumerate(data):
            current_path = f"{path}[{i}]"
            result.append(translate_dict(item, current_path))
        return result
    else:
        return data

def main():
    # 读取中文翻译文件
    with open('src/i18n/locales/zh-CN.json', 'r', encoding='utf-8') as f:
        zh_data = json.load(f)
    
    # 读取现有英文翻译文件
    with open('src/i18n/locales/en-US.json', 'r', encoding='utf-8') as f:
        en_data = json.load(f)
    
    # 找出缺失的部分
    missing_sections = []
    for key in zh_data.keys():
        if key not in en_data:
            missing_sections.append(key)
    
    print(f"需要翻译的部分: {missing_sections}")
    
    # 翻译缺失的部分
    for section in missing_sections:
        print(f"\n开始翻译部分: {section}")
        if section in zh_data:
            en_data[section] = translate_dict(zh_data[section], section)
            print(f"完成翻译部分: {section}")
            
            # 保存中间结果
            with open('src/i18n/locales/en-US-temp.json', 'w', encoding='utf-8') as f:
                json.dump(en_data, f, ensure_ascii=False, indent=2)
    
    # 保存最终结果
    with open('src/i18n/locales/en-US-translated.json', 'w', encoding='utf-8') as f:
        json.dump(en_data, f, ensure_ascii=False, indent=2)
    
    print("\n翻译完成！结果保存在 en-US-translated.json")

if __name__ == "__main__":
    main()
