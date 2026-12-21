
class Employee:
    def __init__(self , name , salary):
        self.name = name
        self.base_salary = salary

    def calculate_pay(self):
        return self.base_salary

class FullTimeEmployee(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def calculate_pay(self):
        return self.base_salary + self.bonus

class ContractEmployee(Employee):
    def __init__(self, name, hours_worked , hourly_rate):
        super().__init__(name, 0)
        self.hours_worked = hours_worked
        self.hourly_rate = hourly_rate

    def calculate_pay(self):
        return self.hours_worked * self.hourly_rate

staffs = [
    ContractEmployee("ashok",50,100),
    FullTimeEmployee("kannan",30000,5000),
    ContractEmployee("lokesh",100, 200)
]
salary = []
for staff in staffs:
    salary.append(staff.calculate_pay())

print(salary)

