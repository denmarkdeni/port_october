# packing 

# a , b = 1, 2
# print(b)
a, *b = 1, 2, 3
print(b)

def collect(*nums, **stat):
    print(nums)
    print(stat)
collect(pi = 3.14 , fp = 2)

# lambda 
# single line function

bill_amount = lambda q , p : q*p
print(bill_amount(3,4))

print((1,2)*3)

avg = lambda a,b,c : (a+b+c) / 3
print(avg(50,60,80))

# bodmas

numbers = [3,5,7,6,4,3,2,5,6,8]
name = "siva"
# print(max(numbers))
def mx(col):
    m = numbers[0]
    # name = "mani"
    numbers[0] = 1
    for i in range(1,len(numbers)):
        if m < numbers[i]:
            m = numbers[i]
    return m
print(mx(numbers))
print(name)
print(numbers)

