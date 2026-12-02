# functions 

# block of program can be reusable.
# it will run only when we call it.

# def function_name():  # declaration 
#     statements

# function_name() # call

def study(book_name , pages=10): # parameters
    print("-------Books History ---------")
    print(f"opens {book_name}")
    print(f"reads {pages} pages")
    print("-----------------------------")

# study("no habits" , 200)    # arguments
# study("always fly" , 185)
# study("world class")

# keyword arguments

from datetime import date

def bill(no , customer , amount , date=date.today()):
    print(f"========= Bill No : {no} ========")
    print(f"Customer Name : {customer}")
    print(f"Amount        : {amount}")
    print(f"Billing Date  : {date}")
    print("---------- Thank you --------------")

bill(101,"Tamil",1200,"2026-11-24")
bill(customer="Joshua",no=200,date="2024-11-20",amount=3000)
bill(203,"David",amount=4500)


# total(5) = 15
# total(6) = 21 

def total(last):
    answer = 0
    for i in range(1,last+1):
        answer += i
    print(answer)

total(5)
total(6)


