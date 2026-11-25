from admin import Admin
from bus_system import BusSystem


def admin_menu(bus_system):
    while True:
        print("\n--- Admin Menu ---")
        print("1. Add Bus")
        print("2. View All Buses")
        print("3. Logout")

        choice = input("Enter Your Choice : ")

        if choice == "1":
            number = input("Enter Bus Number : ")
            route = input("Enter Route : ")
            try:
                seats = int(input("Enter Total Seats : "))
                if seats > 0:
                    bus_system.add_bus(number, route, seats)
                else:
                    print("Seats must be greater than 0!")
            except ValueError:
                print("Invalid input for seats!")

        elif choice == "2":
            bus_system.show_buses()

        elif choice == "3":
            print("Logged out from admin.")
            break

        else:
            print("Invalid Input, Try again !!!!")


def user_menu():
    bus_system = BusSystem()
    admin = Admin()

    while True:
        print("\nWelcome to Bangladesh Bus Ticket Booking System!")
        print("1. Admin Login")
        print("2. Book Ticket")
        print("3. View Buses")
        print("4. Exit")

        choice = input("Enter Your Choice : ")

        if choice == "1":
            username = input("Enter Username : ")
            password = input("Enter Password : ")

            if admin.login(username, password):
                print("Login Successful !!")
                admin_menu(bus_system)
            else:
                print("Invalid Username or Password!")

        elif choice == "2":
            if len(bus_system.buses) == 0:
                print("No buses available to book. Please wait for admin to add buses.")
                continue

            bus_system.show_buses()
            bus_number = input("Enter Bus Number : ")
            name = input("Enter Passenger Name : ")
            phone = input("Enter Phone Number : ")

            bus_system.book_ticket(bus_number, name, phone)

        elif choice == "3":
            bus_system.show_buses()

        elif choice == "4":
            print("Thank you for using our system!")
            break

        else:
            print("Invalid Input, Try again !!!!")



