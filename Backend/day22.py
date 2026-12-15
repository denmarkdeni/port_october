# oops = object oriented programming system

# code organize
# real world entity

# class  = blueprint or template
# objects = instance of the class

# attributes = variables
# behaviours = methods

class Human:
    brain = True # class variable
    def __init__(self,name , age):
        self.name = name  # instance variable
        self.age = age
    
    def eat(self):
        print("eating")

h1 = Human("Hari",24)
print(h1.brain)
# h1.name = "jake"
print(h1.name)
h1.eat()

h2 = Human("gopi", 23)
print(h2.name)
h2.eat()

# Car 
# 4 wheels 
# color , brand
# drive 
# car1 , car2