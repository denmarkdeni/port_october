# nested function 
# recursive function 
# base case
# decorators

def hello(num):
    if num == 5:
        return
    print("hi")
    hello(num + 1)

hello(1)

# recursive

# total , fibonacci ,factorial 

def total(number):
    if number == 0 or number == 1:
        return number
    return number + total(number - 1)

print(total(5))

# 0 1 1 2 3 5 8 13 21 ...

# def fibon(n):
#     i = 0
#     a = 0
#     b = 1 
#     while i < n:
#         print(a , end=" ")
#         c = a + b 
#         a = b
#         b = c
#         i += 1
# fibon(10)

def fibon(num):
    if num in [0,1]:
        return num
    return fibon(num-1) + fibon(num-2)

print(fibon(10))