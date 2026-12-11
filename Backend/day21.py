# frequency counter 

word = "aaaaspppfffggd"

# {"a":4 , "p":3 , "f" :3 , "g":2 , "d":1}
output = {}

for letter in word:
    if letter not in output:
        output[letter] = 1
    else:
        output[letter] += 1

print(output)

# non repeating character

# for x , y in output.items():
#     if y == 1:
#         print(x)
#         break

out = {}
for x,y in output.items():
    if y > 1:
      out[x] = y
print(out)  
