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

    bool add(Booking b) {
        if (taken() + b.seats >= seats_) {
            return false;
        }
        list_.push_back(b);
        return true;
    }

    int taken() {
        int sum = 0;
        for (Booking b : list_) {
            sum += b.seats;
        }
        return sum;
    }

private:
    int seats_;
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
