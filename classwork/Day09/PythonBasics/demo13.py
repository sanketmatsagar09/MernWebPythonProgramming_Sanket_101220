# set

s1 = {15, 25, 35, 45}

print(s1)

for value in s1:
    print(value)

# Add

s1.add(55)

# POP

s1.pop()

# Remove

s1.remove(45)

print(s1)


# Duplicate remove 

s2 = {1, 2, 3, 4}

s3 = {3, 4, 5, 6}

print(f"Union = {s2.union(s3)}")

print(f"Intersection = {s2.intersection(s3)}")