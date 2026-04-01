import re
import json

with open(r"C:\Users\ratys\Desktop\لالاىاىى\New Text Document.txt", "r", encoding="utf-8") as f:
    content = f.read()

tokens = re.split(r'(س\s*\d+\s*-|ج\s*\d+\s*-)', content)

questions = []
current_q = ""
current_a = ""

is_q = False
is_a = False

for token in tokens:
    token = token.strip()
    if not token: continue
    
    if re.match(r'^س\s*\d+\s*-$', token):
        if current_q and current_a:
            questions.append({"question": current_q.strip(), "answer": current_a.strip()})
        current_q = ""
        current_a = ""
        is_q = True
        is_a = False
    elif re.match(r'^ج\s*\d+\s*-$', token):
        is_a = True
        is_q = False
    else:
        if is_q:
            current_q += (" " + token) if current_q else token
        elif is_a:
            current_a += (" " + token) if current_a else token

if current_q and current_a:
    questions.append({"question": current_q.strip(), "answer": current_a.strip()})

for q in questions:
    q['question'] = re.sub(r'\s+', ' ', q['question'])
    q['answer'] = re.sub(r'\s+', ' ', q['answer'])

js_content = "const questions = " + json.dumps(questions, ensure_ascii=False, indent=2) + ";\n"

with open(r"C:\Users\ratys\Desktop\لالاىاىى\questions.js", "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Extracted {len(questions)} questions.")
