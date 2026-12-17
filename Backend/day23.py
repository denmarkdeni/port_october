
class Employee:

    def __init__(self , profession , salary): # dunder methods
        self.profession = profession
        self.salary = salary
        print(f"{profession} object created")

    def __str__(self):
        return f"{self.profession}\'s object"
    
    def __len__(self):
        return len(self.profession)

    def __bool__(self):
        return True if self.salary > 30000 else False

    def __del__(self):
        print(f"{self.profession} object deleted")

    def change_salary(self , new_salary):
        if new_salary > 0:
            self.salary = new_salary
        else:
            print("salary must be positive")

    def view_salary(self):
        return self.salary

ravi = Employee("doctor",40000)
ramu = Employee("teacher",30000)

print(f'ravi is a {ravi.profession} , earns {ravi.salary}')
print(f'ramu is a {ramu.profession} , earns {ramu.salary}')

# for person in [ravi , ramu]:
#     print(f"{person.profession} = {person.salary}")

# ravi.salary = 50000
# print(ravi.salary)  # not correct
ravi.change_salary(-88)
print(ravi.view_salary())

print(ravi)
print(ramu)
print(len(ravi))
print(len(ramu))
print(bool(ravi))
print(bool(ramu))

del ravi

