# Q1. Type Casting
print("----- Q1 -----")
num1 = input("Enter first number : ")
num2 = input("Enter second number : ")

num1 = int(num1)
num2 = int(num2)

print(f"Sum = {num1 + num2}")

# Q2. Even or Odd
print("----- Q2 -----")
num = int(input("Enter a number : "))

if num % 2 == 0:
    print("Number is even")
else:
    print("Number is odd")

# Q3. Grade Evaluation
print("----- Q3 -----")
marks = int(input("Enter your marks : "))

if marks >= 75:
    print("Distinction")
elif marks >= 60:
    print("First Class")
elif marks >= 50:
    print("Second Class")
elif marks >= 35:
    print("Pass")
else:
    print("Fail")

# Q4. Parameterized Function
print("----- Q4 -----")

def calculate(a, b):
    add = a + b
    sub = a - b
    mul = a * b
    div = a / b
    return add, sub, mul, div

add, sub, mul, div = calculate(20, 5)
print(f"Addition = {add}")
print(f"Subtraction = {sub}")
print(f"Multiplication = {mul}")
print(f"Division = {div}")

# Q5. Lambda Function
print("----- Q5 -----")
square = lambda n: n * n
print(f"Square = {square(6)}")
