from bus import Bus
from passenger import Passenger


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
            print(f"Bus: {bus.number} | Route: {bus.route} | Total Seats: {bus.total_seats} | Available: {bus.available_seats()}")
