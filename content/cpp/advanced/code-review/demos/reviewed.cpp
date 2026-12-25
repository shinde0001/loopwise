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
    std::cout << "Weber, 5: " << cabin.add({"Weber", 5}) << "\n";
    std::cout << "Lund, 3: " << cabin.add({"Lund", 3}) << "\n";
    std::cout << "Okafor, -2: " << cabin.add({"Okafor", -2}) << "\n";
    std::cout << "taken: " << cabin.taken() << " of 8\n";
    return 0;
}
