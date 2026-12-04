import mysql.connector

db_name = "python_test_db"

mydbconnection = mysql.connector.connect(
    host="localhost", user="root", passwd="password", database=db_name
)


mycursor = mydbconnection.cursor()


# Query

sqlquery = """
            UPDATE Student
            SET Name = 'Monoar Hossain'
            WHERE Name = 'Ali Monoar'
            """
mycursor.execute(sqlquery)
#  must commit after insert update or delete otherwise it doesn't change
mydbconnection.commit()
print("Data Updated!!!")
