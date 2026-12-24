# Dictionary

student1 = {"name": "Sanket", "roll_no": 101, "standard": 10, "marks": 85}

for key in student1:
    print(f"{key} = {student1[key]}")

student1["marks"] = 92
student1["city"] = "Kolhapur"
print(student1)
