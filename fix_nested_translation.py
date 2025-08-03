#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import hashlib
import random
import time
import requests
import re

# 百度翻译API配置
APP_ID = "YOUR_BAIDU_APP_ID"
SECRET_KEY = "YOUR_BAIDU_SECRET_KEY"
BAIDU_TRANSLATE_URL = "https://fanyi-api.baidu.com/api/trans/vip/translate"

def is_chinese(text):
    """检查文本是否包含中文字符"""
    if not isinstance(text, str):
        return False
    return bool(re.search(r'[\u4e00-\u9fff]', text))

def baidu_translate(text, from_lang='zh', to_lang='en'):
    """使用百度翻译API翻译文本"""
    if not text or not text.strip() or not is_chinese(text):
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
            print(f"  翻译: {text} -> {translated}")
            return translated
        else:
            print(f"翻译错误: {result}")
            return text
    except Exception as e:
        print(f"翻译异常: {e}")
        return text

def fix_nested_chinese(data, path=""):
    """递归查找并翻译所有中文字符串"""
    if isinstance(data, dict):
        result = {}
        for key, value in data.items():
            current_path = f"{path}.{key}" if path else key
            
            if isinstance(value, str) and is_chinese(value):
                print(f"发现中文: {current_path} = {value}")
                result[key] = baidu_translate(value)
                time.sleep(0.1)  # 避免API调用过快
            elif isinstance(value, (dict, list)):
                result[key] = fix_nested_chinese(value, current_path)
            else:
                result[key] = value
        return result
    elif isinstance(data, list):
        result = []
        for i, item in enumerate(data):
            current_path = f"{path}[{i}]"
            if isinstance(item, str) and is_chinese(item):
                print(f"发现中文: {current_path} = {item}")
                result.append(baidu_translate(item))
                time.sleep(0.1)
            elif isinstance(item, (dict, list)):
                result.append(fix_nested_chinese(item, current_path))
            else:
                result.append(item)
        return result
    else:
        return data

def main():
    print("修复英文翻译文件中的嵌套中文问题...")
    
    # 读取当前英文翻译文件
    with open('src/i18n/locales/en-US.json', 'r', encoding='utf-8') as f:
        en_data = json.load(f)
    
    # 查找并修复所有中文内容
    print("扫描中文内容...")
    fixed_data = fix_nested_chinese(en_data)
    
    # 保存修复后的文件
    with open('src/i18n/locales/en-US-fixed.json', 'w', encoding='utf-8') as f:
        json.dump(fixed_data, f, ensure_ascii=False, indent=2)
    
    print("修复完成！结果保存在 en-US-fixed.json")

if __name__ == "__main__":
    main()
