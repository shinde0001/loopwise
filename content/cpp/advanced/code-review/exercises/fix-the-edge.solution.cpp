#include <iostream>
#include <string>
#include <vector>

struct Booking {
    std::string name;
    int seats = 0;
};

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}

    // Adds the booking if it has at least one seat and fits. The last seat may be sold.
    bool add(const Booking& b) {
        if (b.seats < 1 || taken() + b.seats > seats_) {
            return false;
        }
        list_.push_back(b);
        return true;
    }

    int taken() const {
        int sum = 0;
        for (const Booking& b : list_) {
            sum += b.seats;
        }
        return sum;
    }

private:
    int seats_ = 0;
    std::vector<Booking> list_;
};

int main() {
    Cabin cabin(8);
    std::string name;
    int seats = 0;
    // Each booking is typed as: name seats
    while (std::cin >> name >> seats) {
        std::cout << name << ": " << (cabin.add(Booking{name, seats}) ? "booked" : "refused") << "\n";
    }
    std::cout << "taken: " << cabin.taken() << " of 8\n";
    return 0;
}
