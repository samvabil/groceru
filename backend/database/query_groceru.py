#creation of python script which will query data from database file 
import sqlite3

# #establishing connection to sqlite database & printing
#out confirmation if db exists & is successful 
connect = sqlite3.connect('new_groceru.db')
cursor = connect.cursor()
print("connection to database successful!")

#querying specific tables to make sure they exist for NOW
cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='Users';")
result_users = cursor.fetchone()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='Items';")
result_items = cursor.fetchone()

#testing if tables exists
if result_users:
    print("The 'Users' table exists and is ready!")
else:
    print("User table doesn't exist!")
    
if result_items:
    print("The 'Items' table exists and is ready!")
else:
    print("Items table doesn't exist!")

#closing established connection 
connect.close()




