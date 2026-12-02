"""

Dictionary

key value pair collection {key : value}

ordered , mutable , duplicates , keys not allowed , values allowed

"""

bio_data = {
    "name" : "Ravi Kumar",
    "age" : 22,
    "indian" : True,
    "awards": None ,
    "hobbies" : ["books", "ps5" , "cricket" , "coding"]
}

print(bio_data["name"])
print(bio_data["indian"])
# print(bio_data["dob"])  

print(bio_data.get("dob" , "not mentioned"))
print(bio_data.get("age" , "not mentioned"))

bio_data["age"] = 23
bio_data["hobbies"][2] = "football"
bio_data["blood"] = "O +ve"
bio_data.pop("awards")
bio_data.popitem()
bio_data["name"] = "Gopi Krishnan"
bio_data["prize"] = 23

print(bio_data)
print(bio_data["hobbies"])
print(bio_data["hobbies"][2])

print(bio_data.keys())
print(bio_data.values())
print(bio_data.items())

# [("name", "Gopi Krishnan"), ("age" , 22), ...]

animal = [
    ("name" , "Tiger") , ("country" , "india")
]
ani = dict(animal)
ani.update({"food":"non veg", "span_years": 40 })
print(ani)


powers = []
powers.extend(["strength", "speed"])
ani["powers"] = powers
ani["strength"] = "155 lb"
ani["speed"] = "100 km/h"
print(ani)

awards = []  # or list()
dob = ()    # tuple()
id_numbers = set()
bio = {}    # dict()











