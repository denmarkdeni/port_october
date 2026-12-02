# tuple

# immutable , ordered , accept duplicates

birth = ("tamilnadu" , 2000 , 12 , 1)

print(birth[1])
print(birth[-3])
print(birth[1:4])

print(birth.index(2000))
print(birth.count("tamilnadu"))


# list() , tuple() , set() , dict()

editor = list(birth)
editor[0] = "kerala"
editor.append("O +ve")
# editor.pop(4)                 # using index number       
editor.remove(2000)         # using element value
print(editor)

# set

# mutable , unordered , do not accept duplicates 

prime = {2,3,5,19,19,7,11,13,11,7,17,19}

prime.add(23)
prime.remove(13)
prime.update([29,31,37])
# prime.clear()

print(prime) 
print(len(prime))

a = {1,2,3,4}
b = {3,4,5,6}
print(a.union(b))
print(a.intersection(b))
print(a.difference(b))
print(a.symmetric_difference(b))

numbers = [ 12,43,23,54,23,12,43,23,45,23,12 ]

# print(list(set(numbers)))

bio_data = [ "vasu" , 22 , True , 12500.0 , "vasu" , 12500.00]

print(tuple(set(bio_data)))

# Task

print("vasu" in bio_data )





















