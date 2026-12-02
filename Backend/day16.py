def rect_area(width, breath ,unit):
    print(f"this rectangle has {width * breath} {unit}")

rect_area(10, 5 ,"meters")

# return 
# stops the function
# throws the value

def bill(price , quantity):
    return price * quantity
    print("next statement")

ans = bill(5, 2)
print(ans)
print(bill(3,3))

# fact(4) = 24
# fact(5) = 120

product = 1
def fact(n):
    global name
    name = "gopy" 
    global product 
    for i in range(1,n+1):
        product *= i
    return product
print(fact(int(input("enter a number : "))))
print(name)

# print(temperature(30)) -> hot 
# more than 30 - hot
# more than 20 and less than 30 - chill
# more than 10 and less than 20 - cold
# more than 0 and less than 10 - freeze

