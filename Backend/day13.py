# Task 1: Even Numbers (for + conditional)
numbers = [11, 24, 37, 48, 55, 62]
# Collect all even numbers into a new list and print it.
# Output: [24, 48, 62]

out = []
for i in numbers:
    if i % 2 == 0:
        out.append(i)
        break
else:
    print("loop finished successfully")

print(out)

# Task 2: Countdown (while)
# Using a while loop, print numbers from 5 down to 1, then print "Go!".
# Output: 5 4 3 2 1 Go!

i = 5
while i >= 1:
    print(i, end=" ")
    i -= 1
else:
    print("Go !")

# Task 3: Unique Values (for + set)
data = [3, 5, 3, 8, 5, 9, 8]
# Print the unique values using a set, and the count of unique values.
# Output:
# {3, 5, 8, 9}
# 4

uniq = set(data)
print(uniq)
print(len(uniq))

# Task 4: Pass or Fail (for + if/else)
marks = {"ravi": 78, "anu": 32, "kiran": 56}
# Loop through the dictionary and print each name with "pass" (35 or above) or "fail".
# Output:
# ravi pass
# anu fail
# kiran pass

# print(marks["ravi"])
for name in marks:
    if marks[name] >= 35:
        # print(name , marks[name] , "pass")
        status = "pass"
    else:
        # print(name , marks[name], "fail")
        status = "fail"
    print(name , status)


# Task 5: Stop at Negative (for + break)
nums = [4, 9, 2, -1, 7, 5]
# Print the numbers one by one, and stop the loop when a negative number appears.
# Output: 4 9 2

out = []
for i in nums:
    if i >= 0:
        # print(i , end=" ")
        out.append(i)
    else:
        break
print(out)

# Task 6: Skip Multiples of 3 (for + continue)
# Loop from 1 to 12 and print every number except multiples of 3.
# Output: 1 2 4 5 7 8 10 11

out = []
for i in range(1,13):
    if i % 3 == 0:
        continue
    out.append(i)
print(out)

# Task 7: Sum of Digits (while)
number = 5832
# Using a while loop, find the sum of the digits.
# Output: 18

i=0
string = str(number)
total=0
while i < len(string):
    total += int(string[i])
    i += 1
print(total)

total = 0
while number > 0:  # 5832
    ld = number % 10
    total += ld
    number = number // 10
print(total)

