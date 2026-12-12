def insert_student(name: str,math:int,eng:int):
    print("Name: ",name)
    total = math + eng
    print("Total Marks: ",total)

insert_student('sakib','34','70')

# output this is why we need pydantic
"""
Name:  sakib
Total Marks:  3470 
"""