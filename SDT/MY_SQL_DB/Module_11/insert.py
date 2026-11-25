import mysql.connector

db_name = "python_test_db"

mydbconnection = mysql.connector.connect(
    host="localhost", user="root", passwd="password", database=db_name
)


mycursor = mydbconnection.cursor()


# Query

sqlquery = """
            INSERT INTO Student(Roll,Name)
            VALUES('101','Ali Monoar');
            """
mycursor.execute(sqlquery)
#  must commit after insert update or delet otherwise it dosent change
mydbconnection.commit()
print("Data inserted!!!")
