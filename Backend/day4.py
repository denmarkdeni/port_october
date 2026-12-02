# print(4+5)      # addition
# # print("4" + 5)  # error
# print("4" + "5")    # concatenation
# print("4" * 5)

# # type casting

# print(int(5.5))
# print(5 + int("2"))
# print(str(5) + "2")

# # int(), str() , bool() , float()

# print(bool(10))
# print(bool(" "))
# print(bool("false"))
# print(bool(None))
# print(bool([]))
# # print(10 / 0)

# # falsy values

# # 0 , "" , None , [] , () , {} , set(), False

# print(1 and 10 )
# print( 0 or 10)
# print( 2 or True)
# print( "" or 0 )
# print( "" and 0 )
# print( 10 > 5 < 3 > 20 > 6)


# # data types
# # variables
# # type casting
# # operators
# # falsy values
# # collection


# a = 10
# b = 11

# print(a == b)
# print(a is b)   # memory address

# print(id(a))
# print(id(b))


# given = [
#         {"name":"laptop","type":"gold"},
#         {"name":"watch","type":"silver"},
#         {"name":"laptop","type":"plastic"},
#         {"name":"ring","type":"gold"},
#         {"name":"necklace","type":"gold"},
#         {"name":"earring","type":"silver"}
#     ]

# def analyse(products):
#     names = []
#     total = []
#     types = []
#     output = []
#     for product in products:
#         if product["type"] not in types:
#             types.append(product["type"])
#             total.append(1)
#             names.append({product["name"]})
#         else:
#             total[types.index(product["type"])] += 1
#             names[types.index(product["type"])].add(product['name'])

#     for i in range(len(names)): 
#         pair = {types[i]:total[i], "products":names[i]}
#         output.append(pair)

#     return output

# print(analyse(given))

import re
# given = [r"lkjhgfdsa987654321@#//$|\%^&*" , "(*&^%$1234567&^%$#@)"]
# pattern = "[a-zA-Z0-9]"
# out = []
# for word in given:
#     # out.append(re.sub(pattern,"",word))
#     # new_word = ""
#     # for letter in word:
#     #     if re.match(pattern,letter):
#     #         new_word += letter
#     # out.append(new_word)
#     out.append(re.search(pattern , word))
# print(out)

pattern = r"\w+"

print(re.match(pattern, "asdf#gh"))