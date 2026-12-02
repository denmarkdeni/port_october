# Collections

# List

# Ordered , Mutable , Allow Duplicated

# Indexing

# Positive = 0 , 1, 2, ...

# Negative = . . . .  - 2, -1 

planets = [ "mercury" , "venus" , "earth" , "mars", "mars" ]

print(planets[3])
print(planets[-1])
# print(planets[5]) # Index Error

# Slicing   [start : end(exclusive) : steps]

print(planets[0:2])
print(planets[2:4])
print(planets[1:])
print(planets[-4:-2])
print(planets[:2])
print(planets[::2])
print(planets[::-1])

# list built in functions

print(len(planets))

years = [ 2020 , 2000 , 1995 , 2025 , 2016 ]

# print(max(years))
# print(min(years))
# print(sum(years))
print("maximum: " , max(years) , ", " ,  "minimum" , min(years))
print("average :" , sum(years) / len(years))

# F string ( format string )

print(f"maximum : {max(years)} , minimum : {min(years)}")

# built in methods

print(planets.index("earth"))
print(planets.count("mars"))

planets.append("jupiter")
print(planets.pop(3))
planets.extend(["saturn" , "urenus"])
planets.insert(2 , "moon")
# planets.sort()
# planets.sort(reverse=True)
planets.reverse()

print(planets)

# Task

# 1. create a wonders list with three values - taj mahal , pyramid , bridge
# 2. add paisa temple to last
# 3. add multiple values - eiffel tower , sculpture in list
# 4. remove bridge
# 5. order the wonders list alphabetically
# 6. print the length of the wonders





