# armstrong , prime 

# 1 = 1 , 2 = 4 , 3 = 9 , 4 = 16 , 5 = 25
# 6 = 36 , 7 = 49 , 8 = 64 , 9 = 81 , 10 = 100

def is_prime(number):
    for i in range(2 , number):
        if number % i == 0:
            return False
    return True

print(is_prime(5))
print(is_prime(6))

# 123 , digit_count = 3 , 1 = 1 , 2 = 8 , 3 = 27 
# 1 + 8 + 27 = 36 , not armstrong
# 153 , dc = 3 , 1 = 1 , 5 = 125 , 3 = 27 
# 1 + 125 + 27 = 153 , armstrong
# 1234 , dc = 4 , 1 = 1 , 2 = 16 , 3 = 81 , 4 = 256 
# 344 , not armstrong

def digit_count(number):
    # return len(str(number))
    count = 0
    while number > 0:
        number //= 10
        count += 1
    return count

print(digit_count(1398))

def is_armstrong(number):
    dc = digit_count(number)  # 3  
    temp = number # 153
    total = 0 
    while number > 0: 
        last_digit = number % 10 # 1
        total += last_digit ** dc  # 27 + 125 + 1
        number //= 10  # 0
    # if temp == total:
    #     return True
    # else:
    #     return False
    return temp == total

print(is_armstrong(153))
print(is_armstrong(143))

def reverse(number):
    rev = 0
    while number > 0:
        last_digit = number % 10 # 3
        rev = rev * 10 + last_digit # 543
        number //= 10 # 0
    return rev

print(reverse(345))

word = "apple"

def reverse_word(word):
    rev = ""
    for letter in word:
        rev = letter + rev # elppa
    return rev

print(reverse_word(word))