# task 1 

# factorial 

# n = int(input("enter number : "))

# fact = 1
# for i in range(1,n+1):
#     # fact = fact * i
#     fact *= i
# print(f"Output : {fact}")

# Count of vowels ( a , e , i , o , u)

sentence = "hello"
count = 0
for char in sentence:
    if char in "aeiou":
        count += 1
print(f"vowels count : {count}")

# odd numbers 

numbers = [4,7,3,2,6,8,1]
# expected output = [7,3,1]
output = []
for i in numbers:
    if i % 2 == 1:
        # print(i)
        output.append(i)
print(output)


# students and scores

students = ["ravi","guna","ashok","ramu"]
scores = [98,45,23,66]
n = len(students)
for i in range(n):
    print(f"{students[i]} got {scores[i]} marks")