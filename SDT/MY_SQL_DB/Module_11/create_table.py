import mysql.connector

db_name = "python_test_db"

mydbconnection = mysql.connector.connect(
    host="localhost", user="root", passwd="password", database=db_name
)


mycursor = mydbconnection.cursor()


# Query

sqlquery = """
            CREATE TABLE Student
            (
                Roll VARCHAR(4),
                Name VARCHAR(50)
            )
            """
mycursor.execute(sqlquery)
print("Table created!!!")
