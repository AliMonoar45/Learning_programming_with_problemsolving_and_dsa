class Bus:

    def __init__(self, number, route, total_seats):
        self.number = number
        self.route = route
        self.total_seats = total_seats
        self.booked_seats = 0

    def available_seats(self):
        return self.total_seats - self.booked_seats

    def book_seat(self):
        if self.available_seats() > 0:
            self.booked_seats += 1
            return True
        else:
            return False


class Passenger:
    def __init__(self, name, phone, bus):
        self.name = name
        self.phone = phone
        self.bus = bus


class BusSystem:
    def __init__(self):
        self.buses = []
        self.passengers = []

    def add_bus(self, number, route, seats):
        for bus in self.buses:
            if bus.number == number:
                print(f"Bus {number} already exists!")
                return

        new_bus = Bus(number, route, seats)
        self.buses.append(new_bus)
        print(f"Bus {number} added successfully!")

    def book_ticket(self, bus_number, name, phone):
        bus = None
        for b in self.buses:
            if b.number == bus_number:
                bus = b
                break

        if bus is None:
            print("Bus not found!")
            return

        if bus.book_seat():
            passenger = Passenger(name, phone, bus)
            self.passengers.append(passenger)
            print("\nTicket Booked Successfully!")
            print(f"Passenger Name : {name}")
            print(f"Phone Number : {phone}")
            print(f"Bus Number : {bus.number}")
            print(f"Route : {bus.route}")
            print(f"Available Seats : {bus.available_seats()}")
            print("Fare : ৳500")
        else:
            print(f"Sorry, no seats available on bus {bus_number}!")

    def show_buses(self):
        if len(self.buses) == 0:
            print("No buses available right now.")
            return

        print("\nAvailable Buses:")
        for bus in self.buses:
            print(
                f"Bus: {bus.number} | Route: {bus.route} | Total Seats: {bus.total_seats} | Available: {bus.available_seats()}"
            )


class Admin:
    def __init__(self, username="admin", password="1234"):
        self.username = username
        self.password = password

    def login(self, username, password):
        if self.username == username and self.password == password:
            return True
        return False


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

user_menu()