#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import hashlib
import random
import time
import requests

# 百度翻译API配置
APP_ID = "YOUR_BAIDU_APP_ID"
SECRET_KEY = "YOUR_BAIDU_SECRET_KEY"
BAIDU_TRANSLATE_URL = "https://fanyi-api.baidu.com/api/trans/vip/translate"

def baidu_translate(text, from_lang='zh', to_lang='spa'):
    """使用百度翻译API翻译文本到西班牙语"""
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
            translated = result['trans_result'][0]['dst']
            print(f"  翻译: {text[:50]}... -> {translated[:50]}...")
            return translated
        else:
            print(f"翻译错误: {result}")
            return text
    except Exception as e:
        print(f"翻译异常: {e}")
        return text

def translate_dict_to_spanish(data, path=""):
    """递归翻译字典中的所有字符串值到西班牙语"""
    if isinstance(data, dict):
        result = {}
        for key, value in data.items():
            current_path = f"{path}.{key}" if path else key
            
            if isinstance(value, str):
                # 翻译字符串
                result[key] = baidu_translate(value)
                time.sleep(0.1)  # 避免API调用过快
            elif isinstance(value, (dict, list)):
                # 递归处理嵌套结构
                result[key] = translate_dict_to_spanish(value, current_path)
            else:
                # 保持其他类型不变
                result[key] = value
        return result
    elif isinstance(data, list):
        result = []
        for i, item in enumerate(data):
            current_path = f"{path}[{i}]"
            if isinstance(item, str):
                result.append(baidu_translate(item))
                time.sleep(0.1)
            elif isinstance(item, (dict, list)):
                result.append(translate_dict_to_spanish(item, current_path))
            else:
                result.append(item)
        return result
    else:
        return data

def main():
    print("开始翻译西班牙语版本...")
    
    # 读取中文翻译文件
    with open('src/i18n/locales/zh-CN.json', 'r', encoding='utf-8') as f:
        zh_data = json.load(f)
    
    # 读取现有西班牙语文件
    with open('src/i18n/locales/es-ES.json', 'r', encoding='utf-8') as f:
        es_data = json.load(f)
    
    # 找出缺失的部分
    missing_sections = []
    for key in zh_data.keys():
        if key not in es_data:
            missing_sections.append(key)
    
    print(f"需要翻译的部分: {missing_sections}")
    
    # 翻译缺失的部分
    for section in missing_sections:
        print(f"\n开始翻译部分: {section}")
        if section in zh_data:
            es_data[section] = translate_dict_to_spanish(zh_data[section], section)
            print(f"完成翻译部分: {section}")
            
            # 保存中间结果
            with open('src/i18n/locales/es-ES-temp.json', 'w', encoding='utf-8') as f:
                json.dump(es_data, f, ensure_ascii=False, indent=2)
    
    # 保存最终结果
    with open('src/i18n/locales/es-ES-translated.json', 'w', encoding='utf-8') as f:
        json.dump(es_data, f, ensure_ascii=False, indent=2)
    
    print("\n西班牙语翻译完成！结果保存在 es-ES-translated.json")

if __name__ == "__main__":
    main()
