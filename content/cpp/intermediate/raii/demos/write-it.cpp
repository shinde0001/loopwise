#include <iostream>

struct Cabin {
    int free_seats_ = 8;
};

class Reservation {
public:
    Reservation(Cabin& cabin, int seats) : cabin_(cabin), seats_(seats) {
        cabin_.free_seats_ -= seats_;
        std::cout << seats_ << " seats reserved\n";
    }
    ~Reservation() {
        cabin_.free_seats_ += seats_;
        std::cout << seats_ << " seats given back\n";
    }
    Reservation(const Reservation&) = delete;
    Reservation& operator=(const Reservation&) = delete;

private:
    Cabin& cabin_;
    int seats_ = 0;
};

int main() {
    Cabin cabin;
    {
        Reservation family(cabin, 3);
        Reservation school(cabin, 4);
        std::cout << "Free during the trip: " << cabin.free_seats_ << "\n";
    }
    std::cout << "Free after the trip: " << cabin.free_seats_ << "\n";
    return 0;
}
