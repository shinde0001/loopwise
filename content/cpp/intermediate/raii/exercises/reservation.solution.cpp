#include <iostream>

struct Cabin {
    int free_seats_ = 8;
};

class Reservation {
public:
    Reservation(Cabin& cabin, int seats) : cabin_(cabin) {
        if (seats <= cabin_.free_seats_) {
            seats_ = seats;
            cabin_.free_seats_ -= seats_;
        }
    }
    ~Reservation() {
        cabin_.free_seats_ += seats_;
    }
    Reservation(const Reservation&) = delete;
    Reservation& operator=(const Reservation&) = delete;
    bool ok() const {
        return seats_ > 0;
    }

private:
    Cabin& cabin_;
    int seats_ = 0;
};

void ride(Cabin& cabin, int group) {
    Reservation r(cabin, group);
    if (!r.ok()) {
        std::cout << "Group of " << group << ": no room\n";
        return;
    }
    std::cout << "Group of " << group << " rides, " << cabin.free_seats_ << " seats left\n";
}

int main() {
    Cabin cabin;
    int group = 0;
    while (std::cin >> group) {
        ride(cabin, group);
    }
    std::cout << "Free seats: " << cabin.free_seats_ << "\n";
    return 0;
}
