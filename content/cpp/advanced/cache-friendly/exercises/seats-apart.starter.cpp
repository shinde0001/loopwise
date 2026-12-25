#include <iostream>
#include <string>
#include <vector>

struct Booking {
    int id = 0;
    std::string name;
    int lift = 0;
    int seats = 0;
};

// All bookings. The seats of the bookings of one lift are added up very often.
class Bookings {
public:
    void add(const std::string& name, int lift, int seats) {
        int id = static_cast<int>(all_.size()) + 1;
        all_.push_back(Booking{id, name, lift, seats});
    }
    int total_seats(int lift) const {
        int total = 0;
        for (const Booking& b : all_) {
            if (b.lift == lift) {
                total += b.seats;
            }
        }
        return total;
    }
    int count(int lift) const {
        int n = 0;
        for (const Booking& b : all_) {
            if (b.lift == lift) {
                n++;
            }
        }
        return n;
    }

private:
    std::vector<Booking> all_;
};

int main() {
    int wanted = 0;
    std::cin >> wanted;
    Bookings bookings;
    std::string name;
    int lift = 0;
    int seats = 0;
    // Each booking is typed as: name lift seats
    while (std::cin >> name >> lift >> seats) {
        bookings.add(name, lift, seats);
    }
    std::cout << "lift " << wanted << ": " << bookings.total_seats(wanted) << " seats in " << bookings.count(wanted) << " bookings\n";
    return 0;
}
