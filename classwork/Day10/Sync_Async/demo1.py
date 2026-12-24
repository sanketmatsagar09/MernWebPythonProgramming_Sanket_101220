import time

def get_message():
    time.sleep(2)
    return "Hello Sanket"

print("Application started")

message = get_message()

print(message)

print("Application Completed")