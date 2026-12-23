def calculator(a, b):

    add = a + b
    sub = a - b
    mul = a * b
    div = a / b

    return add, sub, mul, div


x = int(input("Enter num 1: "))
y = int(input("Enter num 2: "))

add, sub, mul, div = calculator(x, y)

print(f"Addition: {add}")
print(f"Subtraction: {sub}")
print(f"Multiplication: {mul}")
print(f"Division: {div}")