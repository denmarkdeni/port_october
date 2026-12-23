
# encapsulation 

# restricting the accessibility 

# access modifiers 

# public , protected  ,private

class Account:
    bank = "IOB"
    def __init__(self , name, balance , password):
        self.name = name
        self._balance = balance     # protected
        self.__password = password  # private
    def get_password(self):
        return self.__password
    def set_password(self, new_password):
        if len(str(new_password)) == 4:
            self.__password = new_password
            return "password set successfully"
        return "invalid password"

ac1 = Account("Ravi",20000,9876)
# print(ac1.bank)
# print(ac1._balance)
# print(ac1._Account__password)
print(ac1.get_password())
print(ac1.set_password(8787))
print(ac1.get_password())

