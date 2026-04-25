import bcrypt

password = "Admin@123".encode('utf-8')
hashed = bcrypt.hashpw(password, bcrypt.gensalt())

print(hashed.decode())

