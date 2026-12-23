# oops 4 concepts

# inheritance
# polymorhism
# encapsulation
# abstraction

class Animal:  # parent , base
    legs = 4
    def __init__(self,food,kind):
        self.food = food
        self.kind = kind
    def sound(self):
        print("animal sounds")

class Cat(Animal): # child , derived 
    def __init__(self, food, kind, speed):
        super().__init__(food, kind)
        self.speed = speed
    def jump(self):
        print("jumps safely")
    def run(self):
        print(f"running {self.speed}")

class Lion(Cat):
    pass

cat = Animal("veg","pet")
print(cat.food)
lion = Cat("non veg","wild","80km/h")
lion.sound()
lion.run()
cheetah = Cat("non veg", "wild", "120km/h")
cheetah.run()
print(cheetah.legs)

# 5 types 

# normal 
# multiple = one child many parent 
# multilevel = one child one parent then 
            # that parent inherits another
# hierarchy = one parent many children
# hybrid = two or more inheritance

# polymorphism

class Vehicle:
    def travel(self):
        print('moving one to another place')

class Bike(Vehicle):
    def travel(self):
        print("travelling in road")

class Ship(Vehicle):
    def travel(self):
        print("travelling in water")

class Jet(Vehicle):
    def travel(self):
        print("travelling in air")

v1 = Jet()
v2 = Ship()
v3 = Bike()
v4 = Vehicle()
v1.travel()
v2.travel()
v3.travel()
v4.travel()

# method overriding 
# same method name different behaviour

# method overloading
# same method name different parameter

# def add(a : int , b : int):
#     print(a - b)

# def add(a : str , b : str):
#     print(a + b)

# add(5,10)
# add("5","10")

# allowing the same function,to behave differently 
# depending on the object