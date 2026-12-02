# Task 8: Word Length Dictionary (for + dict)
words = ["apple", "fig", "banana"]
# Create a dictionary where each word is the key and its length is the value.
# Output: {'apple': 5, 'fig': 3, 'banana': 6}

output = {}
for word in words:
    output[word] = len(word)
print(output)


# Task 9: First Number Above 50 (for + break)
scores = [35, 42, 18, 67, 90, 25]
# Find the attempt count (starting from 1) of the first score above 50.
# Output: 4

attempt = 0
for score in scores:
    attempt += 1
    if score > 50:
        break
print(attempt)

# Task 10: Letter Frequency (for + dict + conditional)
text = "banana"
# Count how many times each letter appears, then print only the letters that appear more than once.
# Output:
# {'b': 1, 'a': 3, 'n': 2}
# a 3
# n 2

frq = {}
for letter in text:
    if letter in frq:
        frq[letter] += 1
    else:
        frq[letter] = 1
print(frq)

for i in frq:
    if frq[i] > 1:
        print(i , frq[i])

# palidrome 

word = input("Enter Your Word : ")
# print(word[::-1])
if word == word[::-1]:
    print("palindrome")
else:
    print("not a palindrom")

rev = ""
for letter in word:
    rev = letter + rev

print("palindrome" if word == rev else "not palidrome")