# for var in iterable:
    # statement

# while loop

# initialization
# while condition:
    # statements
    # updation

"""
i = 1
while i <= 10:
    print(i)
    i += 1

i = 10
while i >= 1:
    print(i,end="")
    i -= 1

og_pwd = "d13q"
cur_pwd = input("enter your password : ")
while og_pwd != cur_pwd:
    print("Retry")
    cur_pwd = input("enter your password again : ")
print("Login Success")
"""

# numbers = [89,76,56,43,52,76,21,19]
# need = 76

# print(numbers.index(76))

# for i in range(len(numbers)): #01234567
#     if numbers[i] == need:
#         print(f"The Correct Index is {i}")

# i = 0
# while i <= len(numbers)-1: # i < len(numbers)
#     if numbers[i] == need:
#         print(f"INDEX : {i}")
#     i += 1 

# control statements ( break , continue , pass)

# break = terminates the loop
# continue = skips the current loop
# pass = placeholder

# for i in range(1,101):
#     if i % 2 == 0:
#         print(i)
#     if i == 50:
#         break
# print("Loop ended")

# for i in range(1, 30 , 3):
#     if i % 2 == 0:
#         continue
#     print(i)

# if 2 > 5:
#     pass    # placeholder for avoiding errors
# print("helllo")

numbers = [3,4,2,5,2,5,6,3,2,1]
output = [1,2,3,4,5,6]

# list2 = list(set(numbers))
# list2.sort(reverse=True)
# print(list2)

# out = []
# for number in numbers:
#     if number not in out:
#         out.append(number)
# out.sort()
# print(f"Correct List : {out}")

out = []
for number in numbers:
    if numbers.count(number) > 1 :
        if number not in out:
            out.append(number)
print(out)
