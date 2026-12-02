
# if , elif , else , nested if

# book shop
# student , below 18 = 50% offer
# student , above 18 = 30% offer
# not a students, below 18 = 10% offer
# not a student , above 18 =  no offer
"""
age = int(input("enter your age : "))
is_student = input("are you student ? (yes/no) : ").lower()

if is_student in ["yes" , "s" , "true"]:
    if age <= 18:
        print("50% offer")
    else:
        print("30% offer")
else:
    if age <= 18:
        print("10% offer")
    else:
        print("no offer")
"""
# loops 

# for , while 

# for i in "string":
#     # print("no offer")
#     print(i)

# for i in range(10):  # [0,1,2,3,4,5,6,7,8,9]
#     # print(i)
#     # print(i , "+ 1 =", i+1 )
#     print(f"{i} + 1 = {i+1}")

# for a in range(1,10,3):
#     print(a)
# for b in range(90, 60 , -10):
#     print(b)

# 1 x 2 = 2 
# 2 x 2 = 4 
# ...
# 10 x 2 = 20

# sum of 1 to 10    

# total = 0
# for i in range(1,11):
#     total = i + total
# print(total)

# print(5 is 5)
# print(1000 is 1000)

# num = 10

# def update():
#     global num 
#     print(num)   

# update()

def numbers():
    print("First")
    yield 10

    print("Second")
    yield 20

    print("Third")
    yield 30


result = numbers()

print(next(result))
print(next(result))
print(next(result))