# elif condition

# Finding max num from two numbers

num1 = int(input("Enter marks of first student : "))
num2 = int(input("Enter marks of second student : "))

max = 0

if num1 > num2:
    max = num1
    print(f"num1 is max = {max}")
elif num1 == num2:
    print("Both marks are equal")
else:
    max = num2
    print(f"num2 is max = {max}")
