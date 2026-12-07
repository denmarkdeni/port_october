# decorator functions

def control(func):
    def action():
        print("my logic")
        print(f"i am controlling the {func}")
        func()
    return action

@control
def hello():
    print("welcome")

# hello()

# timer decorator
import time

def timer(func):
    def inner():
        start = time.perf_counter()
        func()
        end = time.perf_counter()
        print(f"Run Time : {end - start}")
    return inner

@timer
def check():
    for i in range(100000000):
        pass
    print("program completed")

# check()

# LEGB Scopes 

# Local , Enclosed , Global , Builtin

def out():
    a = 10 # enclosed
    def inn():
        nonlocal a
        a = 20  # local
        # print(a)
    inn()
    print("nonlocal : " , a)
    return 

a = 30  # global
out()
print("global" , a)

# closure 

def out():
    c = 100
    def inn():
        nonlocal c
        c += 100
        print(c)
    return inn

func = out()
print(func)
func()
func()

funcs = [lambda x: i * x for i in range(3)]
print([f(2) for f in funcs])

[lambda x: 2 * x , lambda x: 2 * x , lambda x: 2 * x]


print(267 is 267)
a = 267
b = 267
print(a is b)