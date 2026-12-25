#include <iostream>
#include <string>
#include <vector>

// All bookings, one vector for each field. The fields of booking i are at place i in every vector.
class Bookings {
public:
    void add(const std::string& name, int lift, int seats) {
        ids_.push_back(static_cast<int>(ids_.size()) + 1);
        names_.push_back(name);
        lifts_.push_back(lift);
        seats_.push_back(seats);
    }
    int total_seats(int lift) const {
        int total = 0;
        for (std::size_t i = 0; i < lifts_.size(); i++) {
            if (lifts_[i] == lift) {
                total += seats_[i];
            }
        }
        return total;
    }
    int count(int lift) const {
        int n = 0;
        for (int l : lifts_) {
            if (l == lift) {
                n++;
            }
        }
        return n;
    }

private:
    std::vector<int> ids_;
    std::vector<std::string> names_;
    std::vector<int> lifts_;
    std::vector<int> seats_;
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
