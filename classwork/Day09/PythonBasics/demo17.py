# List of dictionaries

student_record = [{"name":"Sanket", "roll_num":101, "marks":85},
                  {"name":"Rahul", "roll_num":102, "marks":78}]

print(student_record)

for value in student_record:
    print(value)

# Append

student_record.append({"name":"Amit", "roll_num":103, "marks":70})

# POP

student_record.pop()

print(student_record)