#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}
    int seats() const { return seats_; }
    bool has_room(int guests) const { return guests <= seats_; }

private:
    int seats_ = 0;
};

int main() {
    Cabin c(8);
    std::cout << c.seats() << " seats, room for 5: " << (c.has_room(5) ? "yes" : "no") << "\n";
    return 0;
}
